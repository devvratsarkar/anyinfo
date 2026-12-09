import {Alert} from 'react-native';
import {call, put, takeLatest, all, fork} from 'redux-saga/effects';
import {ActionTypes} from '../constants/actionTypes';
import {ENDPOINTS, LOCAL_SESSION_KEY} from '../constants/text';
import {callNumber, getData, validateStr} from '../utils';
import {api, isSessionExpired} from '../utils/api';

const getErrorData = error => error?.data || error?.response?.data || {};

const getResults = response =>
  Array.isArray(response?.data?.results) ? response.data.results : [];

const getBookmarks = payload => {
  // console.log('Receive Payload', payload);
  return api({
    url: ENDPOINTS.BASE_URL + ENDPOINTS.GET_ALL_FAVOURITES,
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
      Authorization: payload.tokenType + ' ' + payload.accessToken,
    },
  });
};

function* initiateGetBookmarks(action) {
  if (action.payload.guestFlow) {
    const bookmark = yield call(getData, LOCAL_SESSION_KEY.BOOKMARK);
    if (bookmark !== null && bookmark !== undefined && bookmark !== '') {
      yield put({
        type: ActionTypes.BOOKMARKS,
        data: JSON.parse(bookmark),
        status: false,
      });
    } else {
      yield put({
        type: ActionTypes.BOOKMARKS,
        data: [],
        status: false,
      });
    }
  } else {
    try {
      yield put({type: ActionTypes.IS_LOADING, status: true});
      const apiResponse = yield call(getBookmarks, action.payload);
      // console.log('Success!!');

      yield put({
        type: ActionTypes.BOOKMARKS,
        data: getResults(apiResponse),
        status: false,
      });
    } catch (err) {
      console.log('Error', err);
      if (isSessionExpired(err)) {
        Alert.alert('Session Expired. Kindly ReLogin');
        yield put({
          type: ActionTypes.INITIATE_LOGOUT,
        });
      }
      yield put({
        type: ActionTypes.BOOKMARK_ERROR,
        data: getErrorData(err),
        status: false,
      });
    }
  }
}

function* initiateResetBookmark(action) {
  yield put({type: ActionTypes.RESET_BOOKMARK});
}

export default function* watcherSaga() {
  yield takeLatest(ActionTypes.INITIATE_GET_BOOKMARKS, initiateGetBookmarks);
  yield takeLatest(ActionTypes.INITIATE_RESET_BOOKMARK, initiateResetBookmark);
}
