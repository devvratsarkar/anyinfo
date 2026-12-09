import {Alert} from 'react-native';
import {call, put, takeLatest} from 'redux-saga/effects';
import {ActionTypes} from '../constants/actionTypes';
import {ENDPOINTS} from '../constants/text';
import {api, isSessionExpired} from '../utils/api';

const getErrorData = error => error?.data || error?.response?.data || {};

const startRegister = payload => {
  console.log('Receive Payload');
  return api({
    url: ENDPOINTS.BASE_URL + ENDPOINTS.REGISTER,
    method: 'post',
    data: payload,
  });
};

function* initiateRegister(action) {
  try {
    yield put({type: ActionTypes.IS_LOADING, status: true});
    const apiResponse = yield call(startRegister, action.payload);
    console.log('Success!!');
    yield put({
      type: ActionTypes.REGISTER_DETAILS,
      data: apiResponse,
      status: false,
    });
  } catch (err) {
    console.log('Error');
    yield put({
      type: ActionTypes.REGISTER_ERROR,
      data: getErrorData(err),
      status: false,
    });
  }
}

function* resetRegister(action) {
  yield put({type: ActionTypes.RESET_REGISTER});
}
const getUserDetails = payload => {
  console.log('Receive Payload', payload);
  return api({
    url: ENDPOINTS.BASE_URL + ENDPOINTS.GET_USER,
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
      Authorization: payload.tokenType + ' ' + payload.accessToken,
    },
  });
};

const updateUser = payload => {
  console.log('Receive Payload', payload);
  return api({
    url: ENDPOINTS.BASE_URL + ENDPOINTS.UPDATE_USER,
    method: 'put',
    data: payload.data,
    headers: {
      'Content-Type': 'application/json',
      Authorization: payload.tokenType + ' ' + payload.accessToken,
    },
  });
};

function* initiateGetUserDetails(action) {
  try {
    yield put({type: ActionTypes.IS_LOADING, status: true});

    const apiResponse = yield call(getUserDetails, action.payload);
    console.log('SUCCESS', apiResponse);
    yield put({
      type: ActionTypes.USER_DETAILS,
      data: apiResponse.user,
      status: false,
    });
  } catch (e) {
    if (isSessionExpired(e)) {
      Alert.alert('Session Expired. Kindly ReLogin');
      yield put({
        type: ActionTypes.INITIATE_LOGOUT,
      });
    } else {
      console.log('ERROR IN GETTING USER DETAILS', e);
      yield put({
        type: ActionTypes.ERROR_USER_DETAILS,
        data: getErrorData(e),
        status: false,
      });
    }
  }
}

function* initiateUpdateUser(action) {
  try {
    yield put({type: ActionTypes.IS_LOADING, status: true});

    const apiResponse = yield call(updateUser, action.payload);
    console.log('SUCCESS', apiResponse);
    yield put({
      type: ActionTypes.UPDATE_USER,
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
      console.log('ERROR IN GETTING USER DETAILS', e);
      yield put({
        type: ActionTypes.ERROR_UPDATING_USER,
        data: getErrorData(e),
        status: false,
      });
    }
  }
}

export default function* watcherSaga() {
  yield takeLatest(ActionTypes.INITIATE_USER_REGISTER, initiateRegister);
  yield takeLatest(ActionTypes.INITIATE_RESET_REGISTER, resetRegister);
  yield takeLatest(
    ActionTypes.INITIATE_GET_USER_DETAILS,
    initiateGetUserDetails,
  );
  yield takeLatest(ActionTypes.INITIATE_UPDATE_USER, initiateUpdateUser);
}
