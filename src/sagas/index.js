/* eslint-disable prettier/prettier */
import {fork} from 'redux-saga/effects';
import login from './LoginSaga';
import address from './AddressSaga';
import register from './RegisterSaga';
import nearby from './NearbySaga';
import bookmark from './BookmarkSaga';

export default function* rootSaga() {
  yield fork(login);
  yield fork(address);
  yield fork(register);
  yield fork(nearby);
  yield fork(bookmark);
}
