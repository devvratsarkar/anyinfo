import {Alert} from 'react-native';
import {call, put, takeLatest} from 'redux-saga/effects';
import {ActionTypes} from '../constants/actionTypes';
import {ENDPOINTS, LOCAL_SESSION_KEY, TEXT} from '../constants/text';
import {clearData, getData, storeData, validateStr} from '../utils';
import {api} from '../utils/api';

const getErrorData = error => error?.data || error?.response?.data || {};

const startLogin = payload => {
  // console.log('Receive Payload');
  return api({
    url: ENDPOINTS.BASE_URL + ENDPOINTS.LOGIN,
    method: 'post',
    data: payload,
  });
};

function* initiateLogin(action) {
  try {
    yield put({type: ActionTypes.IS_LOADING, status: true});
    const apiResponse = yield call(startLogin, action.payload);
    console.log('Success!!');
    yield put({
      type: ActionTypes.LOGIN_DETAILS,
      data: apiResponse,
      status: false,
    });
  } catch (err) {
    console.log('Error');
    yield put({
      type: ActionTypes.ERROR,
      data: getErrorData(err),
      status: false,
    });
  }
}
function* initiateResetLogin(action) {
  console.log('RESET LOGIN INITIATED');
  yield put({type: ActionTypes.RESET_LOGIN});
}

function* initiateSaveToken(action) {
  try {
    const {token, tokenType} = action.payload;
    // console.log('...>', token, tokenType);

    yield call(storeData, LOCAL_SESSION_KEY.TOKEN, token);
    yield call(storeData, LOCAL_SESSION_KEY.TOKENTYPE, tokenType);
    yield put({type: ActionTypes.SAVE_TOKEN, payload: action.payload});
  } catch (e) {
    console.log(e);
  }
}
function* initiateGetToken(action) {
  try {
    const token = yield call(getData, LOCAL_SESSION_KEY.TOKEN);
    const tokenType = yield call(getData, LOCAL_SESSION_KEY.TOKENTYPE);
    // console.log('___>', token, tokenType);

    if (validateStr(token) && validateStr(tokenType)) {
      yield put({
        type: ActionTypes.SAVE_TOKEN,
        payload: {token: token, tokenType: tokenType},
      });
    } else {
      // console.log('inEsle');
      yield put({
        type: ActionTypes.SAVE_TOKEN,
        payload: {token: '', tokenType: ''},
      });
    }
  } catch (e) {
    console.log(e);
  }
}
function* initiateLogout(action) {
  try {
    yield call(clearData);
    yield put({
      type: ActionTypes.LOGOUT,
      payload: {
        token: '',
        tokenType: '',
        isUserLoginIn: false,
        guestFlow: false,
      },
    });

    console.log('Logout Happen');
  } catch (e) {
    console.log(e);
  }
}

function* initiateLoginByToken(action) {
  if (
    validateStr(action.payload.token) &&
    validateStr(action.payload.tokenType)
  ) {
    console.log(action.payload.token, action.payload.tokenType);
    console.log('Login By Token Happen!!');
    yield put({type: ActionTypes.LOGIN_BY_TOKEN, status: true});
  }
}

const forgotPassword = payload => {
  console.log('Receive Payload', payload);
  return api({
    url: ENDPOINTS.BASE_URL + ENDPOINTS.FORGOT_PASSWORD,
    method: 'post',
    data: payload.data,
    headers: {
      'Content-Type': 'application/json',
    },
  });
};

const resetPassword = payload => {
  console.log('Receive Payload', payload);
  return api({
    url: ENDPOINTS.BASE_URL + ENDPOINTS.RESET_PASSWORD,
    method: 'post',
    data: payload.data,
    headers: {
      'Content-Type': 'application/json',
    },
  });
};

function* initiateForgotPassword(action) {
  try {
    yield put({type: ActionTypes.IS_LOADING, status: true});

    const apiResponse = yield call(forgotPassword, action.payload);
    yield put({
      type: ActionTypes.FORGOT_PASSWORD,
      status: false,
      data: apiResponse,
    });

    console.log('Success', apiResponse);
  } catch (err) {
    console.log('ERROR IN FORGOT PASSWORD', err);
    Alert.alert('Alert', getErrorData(err)?.msg || 'Unable to process forgot password right now.');
    yield put({
      type: ActionTypes.ERROR_FORGOT_PASSWORD,
      data: getErrorData(err),
      status: false,
    });
  }
}

function* initiateResetPassword(action) {
  try {
    yield put({type: ActionTypes.IS_LOADING, status: true});
    const apiResponse = yield call(resetPassword, action.payload);
    console.log('Success', apiResponse);
    yield put({
      type: ActionTypes.RESET_PASSWORD,
      status: false,
      data: apiResponse,
    });
  } catch (err) {
    console.log('ERROR IN FORGOT PASSWORD', err);
    Alert.alert('Alert', getErrorData(err)?.msg || 'Unable to reset password right now.');
    yield put({
      type: ActionTypes.ERROR_RESET_PASSWORD,
      data: getErrorData(err),
      status: false,
    });
  }
}

function* initiateSkip(action) {
  yield put({type: ActionTypes.IS_LOADING, status: true});
  try {
    yield call(clearData);
  } catch (e) {
    console.log(e);
  }
  yield put({
    type: ActionTypes.SKIP_FLOW,
    status: false,
    guestFlow: true,
  });
}

export default function* watcherSaga() {
  yield takeLatest(ActionTypes.INITIATE_LOGIN, initiateLogin);
  yield takeLatest(ActionTypes.INITIATE_RESET_LOGIN, initiateResetLogin);
  yield takeLatest(ActionTypes.INITIATE_SAVE_TOKEN, initiateSaveToken);
  yield takeLatest(ActionTypes.INITIATE_GET_TOKEN, initiateGetToken);
  yield takeLatest(ActionTypes.INITIATE_LOGIN_BY_TOKEN, initiateLoginByToken);
  yield takeLatest(ActionTypes.INITIATE_LOGOUT, initiateLogout);
  yield takeLatest(
    ActionTypes.INITIATE_FORGOT_PASSWORD,
    initiateForgotPassword,
  );
  yield takeLatest(ActionTypes.INITIATE_RESET_PASSWORD, initiateResetPassword);
  yield takeLatest(ActionTypes.INITIATE_SKIP, initiateSkip);
}
