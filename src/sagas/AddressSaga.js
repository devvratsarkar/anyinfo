import {call, put, takeLatest} from 'redux-saga/effects';
import {ActionTypes} from '../constants/actionTypes';
import {ENDPOINTS} from '../constants/text';
import {api} from '../utils/api';

const searchByPincode = pincode => {
  // console.log('Receive Payload', pincode);
  return api({
    url: ENDPOINTS.BASE_URL + ENDPOINTS.PINCODE_SEARCH + '' + pincode,
    method: 'get',
    // data: payload,
  });
};

function* initiateSearchByPincode(action) {
  try {
    yield put({type: ActionTypes.IS_ADDRESS_LOADING, status: true});
    const apiResponse = yield call(searchByPincode, action.pincode);
    // console.log('Success!!');
    yield put({
      type: ActionTypes.ADDRESSES,
      data: apiResponse,
      status: false,
    });
  } catch (err) {
    console.log('Error', err);
    yield put({
      type: ActionTypes.ADDRESS_ERROR,
      data: err.data,
      status: false,
    });
  }
}

export default function* watcherSaga() {
  yield takeLatest(
    ActionTypes.INITIATE_SEARCH_BY_PINCODE,
    initiateSearchByPincode,
  );
}
