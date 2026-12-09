import {createSelector} from 'reselect';
import REDUCER_KEY from '../utils/reducerKeys';

const selectGlobalSubStore = store => {
  // console.log(store.toObject(), store.toObject()[REDUCER_KEY.LOGIN_REDUCER]);
  return store.toObject()[REDUCER_KEY.LOGIN_REDUCER].toObject();
};

const isUserLoginIn = createSelector(selectGlobalSubStore, globalState => {
  return globalState.isUserLoginIn;
});

const isError = createSelector(
  selectGlobalSubStore,
  globalState => globalState.isError,
);
const getErrorMessage = createSelector(
  selectGlobalSubStore,
  globalState => globalState.errorMessage,
);

const getUserDetails = createSelector(
  selectGlobalSubStore,
  globalState => globalState.userDetails,
);
const isLoading = createSelector(
  selectGlobalSubStore,
  globalState => globalState.isLoading,
);
const getToken = createSelector(
  selectGlobalSubStore,
  globalState => globalState.token,
);

const getTokenType = createSelector(
  selectGlobalSubStore,
  globalState => globalState.tokenType,
);

const forgotPassword = createSelector(
  selectGlobalSubStore,
  globalState => globalState.forgotPassword,
);
const errorForgotPassword = createSelector(
  selectGlobalSubStore,
  globalState => globalState.errorForgotPassword,
);
const resetPassword = createSelector(
  selectGlobalSubStore,
  globalState => globalState.resetPassword,
);
const errorResetPassword = createSelector(
  selectGlobalSubStore,
  globalState => globalState.errorResetPassword,
);

const guestFlow = createSelector(
  selectGlobalSubStore,
  globalState => globalState.guestFlow,
);

export {
  isUserLoginIn,
  isError,
  getErrorMessage,
  getUserDetails,
  isLoading,
  getToken,
  getTokenType,
  forgotPassword,
  errorForgotPassword,
  resetPassword,
  errorResetPassword,
  guestFlow,
};
