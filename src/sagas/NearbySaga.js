import {Alert} from 'react-native';
import {call, put, takeLatest, all, fork} from 'redux-saga/effects';
import {ActionTypes} from '../constants/actionTypes';
import {ENDPOINTS, LOCAL_SESSION_KEY, TEXT} from '../constants/text';
import {addKm, callNumber, getData, storeData, validateStr} from '../utils';
import {api, isSessionExpired} from '../utils/api';

const getErrorData = error => error?.data || error?.response?.data || {};

const getErrorMessage = error => {
  const errorData = getErrorData(error);

  if (typeof errorData === 'string') {
    return errorData;
  }

  return errorData?.msg || 'Unable to fetch nearby locations right now.';
};

const getResults = response =>
  Array.isArray(response?.results)
    ? response.results
    : Array.isArray(response?.data?.results)
    ? response.data.results
    : [];

const getNextPageToken = response =>
  response?.next_page_token || response?.data?.next_page_token || '';

const getPlaceResult = response => response?.data?.result || response?.result;

const DEFAULT_NEARBY_RADIUS = 5000;
const GOOGLE_PLACES_BASE_URL = 'https://maps.googleapis.com/maps/api/place';

const NEARBY_KEYWORD_MAP = {
  chemist: 'pharmacy',
  emergency: 'hospital',
};

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

const normalizeGuestKeyword = keyword => {
  const normalizedKeyword = keyword?.trim()?.toLowerCase();

  if (!normalizedKeyword) {
    return keyword;
  }

  return NEARBY_KEYWORD_MAP[normalizedKeyword] || normalizedKeyword;
};

const buildGooglePlacesParams = data => ({
  key: TEXT.GOOGLE_API_KEY,
  ...data,
});

const fetchGuestNearby = async data => {
  const requestData = {
    ...data,
  };

  if (validateStr(requestData?.next_page_token)) {
    // Google requires a short delay before a next page token becomes valid.
    await wait(2000);
  }

  const response = await api({
    url: `${GOOGLE_PLACES_BASE_URL}/nearbysearch/json`,
    method: 'get',
    params: buildGooglePlacesParams(requestData),
  });

  // Google reports failures like REQUEST_DENIED with HTTP 200. Next-page
  // requests are skipped: a not-yet-valid token must not wipe the loaded list.
  if (
    !validateStr(requestData?.next_page_token) &&
    response?.status &&
    !['OK', 'ZERO_RESULTS'].includes(response.status)
  ) {
    throw {
      data: {
        msg:
          response.error_message ||
          `Unable to fetch nearby locations (${response.status}).`,
      },
    };
  }

  return response;
};

const fetchGuestPlaceDetails = data =>
  api({
    url: `${GOOGLE_PLACES_BASE_URL}/details/json`,
    method: 'get',
    params: buildGooglePlacesParams(data),
  });

const buildNearbyPayload = payload => ({
  ...payload,
  data: {
    ...payload?.data,
    keyword: normalizeGuestKeyword(payload?.data?.keyword),
    radius: payload?.data?.radius || DEFAULT_NEARBY_RADIUS,
  },
});

const searchNearby = payload => {
  const requestPayload = buildNearbyPayload(payload);

  console.log('Receive Payload', requestPayload);
  if (requestPayload.guestFlow) {
    return fetchGuestNearby(requestPayload.data);
  }
  return api({
    url: ENDPOINTS.BASE_URL + ENDPOINTS.NEARBY_SEARCH,
    method: 'post',
    data: requestPayload.data,
    headers: {
      'Content-Type': 'application/json',
      Authorization: requestPayload.tokenType + ' ' + requestPayload.accessToken,
    },
  });
};

const proceedForBookmark = payload => {
  return api({
    url: ENDPOINTS.BASE_URL + ENDPOINTS.BOOKMARK_TOGGLE,
    method: 'post',
    data: payload.data,
    headers: {
      'Content-Type': 'application/json',
      Authorization: payload.tokenType + ' ' + payload.accessToken,
    },
  });
};
const getPlaceDetails = async payload => {
  console.log('receive payload of place');
  if (payload.guestFlow) {
    try {
      let response = await fetchGuestPlaceDetails(payload.data);
      const result = getPlaceResult(response);

      if (response?.statusCode === 200 && result) {
        return {
          ...payload.item,
          address: result.formatted_address,
          contactNo: result.international_phone_number,
        };
      }

      return {
        ...payload.item,
        address: result?.formatted_address,
        contactNo: result?.international_phone_number,
      };
    } catch (err) {
      console.log('ERROR in Getting place Details', err);
      throw err;
    }
  } else {
    try {
      let response = await api({
        url: ENDPOINTS.BASE_URL + ENDPOINTS.PLACE_DETAILS,
        method: 'post',
        data: payload.data,
        headers: {
          'Content-Type': 'application/json',
          Authorization: payload.tokenType + ' ' + payload.accessToken,
        },
      });
      const result = getPlaceResult(response);

      if (response?.statusCode === 200 && result) {
        return {
          ...payload.item,
          address: result.formatted_address,
          contactNo: result.international_phone_number,
        };
      }

      return {
        ...payload.item,
        address: result?.formatted_address,
        contactNo: result?.international_phone_number,
      };
    } catch (err) {
      console.log('ERROR in Getting place Details', err);
      throw err;
    }
  }
};

function* initiateGetNearby(action) {
  try {
    yield put({type: ActionTypes.IS_LOADING, status: true});
    const apiResponse = yield call(searchNearby, action.payload);
    console.log('Success!!');
    yield put({
      type: ActionTypes.NEARBY_DATA,
      data: addKm(getResults(apiResponse), action.payload?.data?.location),
      nextPageToken: getNextPageToken(apiResponse),
      status: false,
    });
  } catch (err) {
    console.log('Error', err);
    if (!action.payload?.guestFlow && isSessionExpired(err)) {
      Alert.alert('Session Expired. Kindly ReLogin');
      yield put({
        type: ActionTypes.INITIATE_LOGOUT,
      });
    } else if (!getErrorData(err)?.alertShown) {
      Alert.alert('Alert', getErrorMessage(err));
    }
    yield put({
      type: ActionTypes.NEARBY_ERROR,
      data: getErrorData(err),
      status: false,
    });
  }
}

function* initiateProceedForCall(action) {
  try {
    const apiResponse = yield call(getPlaceDetails, action.payload);
    console.log(apiResponse);
    const contactNo = apiResponse?.contactNo;
    if (validateStr(contactNo)) {
      console.log('SUCCESS', contactNo);
      yield call(callNumber, contactNo);
      yield put({
        type: ActionTypes.PROCEED_FOR_CALL,
        contactNo: contactNo,
        status: false,
      });
    } else {
      Alert.alert('Alert', 'No Contact No Available.');
    }
  } catch (e) {
    if (!action.payload?.guestFlow && isSessionExpired(e)) {
      Alert.alert('Session Expired. Kindly ReLogin');
      yield put({
        type: ActionTypes.INITIATE_LOGOUT,
      });
    } else if (!getErrorData(e)?.alertShown) {
      Alert.alert('Alert', getErrorData(e)?.msg || 'Unable to fetch place details right now.');
      console.log('ERROR IN Proceed For Call', e);
    }

    yield put({
      type: ActionTypes.PROCEED_FOR_CALL,
      contactNo: '',
      status: false,
    });
  }
}

function* initiateGetNextNearby(action) {
  try {
    yield put({type: ActionTypes.IS_LOADING, status: true});
    const apiResponse = yield call(searchNearby, action.payload);
    console.log(
      'Success!!',
      action.payload.initialData,
      getResults(apiResponse),
    );

    const initialData = Array.isArray(action.payload.initialData)
      ? action.payload.initialData
      : [];
    const loadedPlaceIds = new Set(
      initialData.map(item => item?.place_id).filter(Boolean),
    );
    const newResults = addKm(
      getResults(apiResponse).filter(
        item => !item?.place_id || !loadedPlaceIds.has(item.place_id),
      ),
      action.payload?.data?.location,
    );

    yield put({
      type: ActionTypes.NEARBY_DATA,
      data: [...initialData, ...newResults],
      nextPageToken: getNextPageToken(apiResponse),
      status: false,
    });
  } catch (err) {
    console.log('Error', err);
    if (!action.payload?.guestFlow && isSessionExpired(err)) {
      Alert.alert('Session Expired. Kindly ReLogin');
      yield put({
        type: ActionTypes.INITIATE_LOGOUT,
      });
    } else if (action.payload?.guestFlow && !getErrorData(err)?.alertShown) {
      Alert.alert('Alert', getErrorMessage(err));
    }
    yield put({
      type: ActionTypes.NEARBY_ERROR,
      data: getErrorData(err),
      status: false,
    });
  }
}

function* initiateResetNearby(action) {
  yield put({type: ActionTypes.RESET_NEARBY});
}

function* initiateProceedForBookmark(action) {
  if (action.payload.guestFlow) {
    const bookmark = yield call(getData, LOCAL_SESSION_KEY.BOOKMARK);
    // console.log('bo', bookmark);
    if (bookmark !== null && bookmark !== undefined && bookmark !== '') {
      let payload = JSON.parse(bookmark);
      if (action.payload.delete) {
        console.log('deleting bookmark');
        payload = payload.filter(
          item => item.place_id !== action.payload.data.place_id,
        );
      } else {
        payload = payload.filter(
          item => item.place_id !== action.payload.data.place_id,
        );
        payload.unshift(action.payload.data);
      }
      yield call(
        storeData,
        LOCAL_SESSION_KEY.BOOKMARK,
        JSON.stringify(payload),
      );
      yield put({
        type: ActionTypes.BOOKMARK,
        data: payload,
        status: false,
      });
    } else {
      let payload = [];
      payload.push(action.payload.data);
      yield call(
        storeData,
        LOCAL_SESSION_KEY.BOOKMARK,
        JSON.stringify(payload),
      );
      yield put({
        type: ActionTypes.BOOKMARK,
        data: payload,
        status: false,
      });
    }
  } else {
    try {
      yield put({type: ActionTypes.IS_LOADING, status: true});
      const apiResponse = yield call(proceedForBookmark, action.payload);
      console.log('BOOKMARK SUCCESS', apiResponse);
      yield put({
        type: ActionTypes.BOOKMARK,
        data: apiResponse,
        status: false,
      });
    } catch (e) {
      if (isSessionExpired(e)) {
        Alert.alert('Session Expired. Kindly ReLogin');
        yield put({
          type: ActionTypes.INITIATE_LOGOUT,
        });
      } else {
        Alert.alert('Alert', getErrorData(e)?.msg || 'Error While Marking Favourite.');
      }

      yield put({type: ActionTypes.IS_LOADING, status: false});
      console.log(e);
    }
  }
}

export default function* watcherSaga() {
  yield takeLatest(ActionTypes.INITIATE_GET_NEARBY_DATA, initiateGetNearby);
  yield takeLatest(ActionTypes.INITIATE_RESET_NEARBY, initiateResetNearby);
  yield takeLatest(
    ActionTypes.INITIATE_GET_NEXT_NEARBY_DATA,
    initiateGetNextNearby,
  );
  yield takeLatest(
    ActionTypes.INITITATE_PROCEED_FOR_CALL,
    initiateProceedForCall,
  );
  yield takeLatest(
    ActionTypes.INITITATE_PROCEED_FOR_BOOKMARK,
    initiateProceedForBookmark,
  );
}
