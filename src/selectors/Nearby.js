import {createSelector} from 'reselect';
import REDUCER_KEY from '../utils/reducerKeys';

const selectGlobalSubStore = store => {
  // console.log(store.toObject(), store.toObject()[REDUCER_KEY.LOGIN_REDUCER]);
  return store.toObject()[REDUCER_KEY.NEARBY_REDUCER].toObject();
};

const isNearbyFound = createSelector(selectGlobalSubStore, globalState => {
  return globalState.isNearbyFound;
});

const isNearbyError = createSelector(
  selectGlobalSubStore,
  globalState => globalState.isNearbyError,
);
const getNearbyErrorMessage = createSelector(
  selectGlobalSubStore,
  globalState => globalState.errorNearbyMessage,
);

const nearbyDetails = createSelector(
  selectGlobalSubStore,
  globalState => globalState.nearbyDetails,
);

const getNextPageToken = createSelector(
  selectGlobalSubStore,
  globalState => globalState.nextPageToken,
);
const isLoading = createSelector(
  selectGlobalSubStore,
  globalState => globalState.isLoading,
);
const bookmarkData = createSelector(
  selectGlobalSubStore,
  globalState => globalState.bookmark,
);

export {
  isNearbyFound,
  isNearbyError,
  getNearbyErrorMessage,
  nearbyDetails,
  isLoading,
  getNextPageToken,
  bookmarkData,
};
