import {createSelector} from 'reselect';
import REDUCER_KEY from '../utils/reducerKeys';

const selectGlobalSubStore = store =>
  store.toObject()[REDUCER_KEY.ADDRESS_REDUCER].toObject();

const isAddressFound = createSelector(selectGlobalSubStore, globalState => {
  return globalState.isAddressFound;
});

const isAddressError = createSelector(
  selectGlobalSubStore,
  globalState => globalState.isAddressError,
);
const getAddressErrorMessage = createSelector(
  selectGlobalSubStore,
  globalState => globalState.addressErrorMessage,
);

const addresses = createSelector(
  selectGlobalSubStore,
  globalState => globalState.addresses,
);
const isAddressLoading = createSelector(
  selectGlobalSubStore,
  globalState => globalState.isAddressLoading,
);

export {
  isAddressFound,
  isAddressError,
  getAddressErrorMessage,
  addresses,
  isAddressLoading,
};
