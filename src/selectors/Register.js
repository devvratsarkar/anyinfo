import {createSelector} from 'reselect';
import REDUCER_KEY from '../utils/reducerKeys';

const selectGlobalSubStore = store => {
  // console.log(store.toObject(), store.toObject()[REDUCER_KEY.LOGIN_REDUCER]);
  return store.toObject()[REDUCER_KEY.REGISTER_REDUCER].toObject();
};

const isUserRegister = createSelector(selectGlobalSubStore, globalState => {
  return globalState.isUserRegister;
});

const isRegisterError = createSelector(
  selectGlobalSubStore,
  globalState => globalState.isRegisterError,
);
const getRegisterErrorMessage = createSelector(
  selectGlobalSubStore,
  globalState => globalState.errorRegisterMessage,
);

const getRegisterDetails = createSelector(
  selectGlobalSubStore,
  globalState => globalState.registerUserDetails,
);
const isLoading = createSelector(
  selectGlobalSubStore,
  globalState => globalState.isLoading,
);

const userDetails = createSelector(
  selectGlobalSubStore,
  globalState => globalState.userDetails,
);

const errorUserDetails = createSelector(
  selectGlobalSubStore,
  globalState => globalState.errorUserDetails,
);

const isUserDetailsUpdated = createSelector(
  selectGlobalSubStore,
  globalState => globalState.isUserDetailsUpdated,
);
const updateUser = createSelector(
  selectGlobalSubStore,
  globalState => globalState.updateUser,
);
const errorUpdateUser = createSelector(
  selectGlobalSubStore,
  globalState => globalState.errorUpdateUser,
);

export {
  isUserRegister,
  isRegisterError,
  getRegisterErrorMessage,
  getRegisterDetails,
  isLoading,
  userDetails,
  errorUserDetails,
  isUserDetailsUpdated,
  updateUser,
  errorUpdateUser,
};
