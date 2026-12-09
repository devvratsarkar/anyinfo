import {createSelector} from 'reselect';
import REDUCER_KEY from '../utils/reducerKeys';

const selectGlobalSubStore = store => {
  // console.log(store.toObject(), store.toObject()[REDUCER_KEY.LOGIN_REDUCER]);
  return store.toObject()[REDUCER_KEY.BOOKMARK_REDUCER].toObject();
};

const isBookmarkFound = createSelector(selectGlobalSubStore, globalState => {
  return globalState.isBookmarkFound;
});

const isBookmarkError = createSelector(
  selectGlobalSubStore,
  globalState => globalState.isBookmarkError,
);
const getBookmarkMessage = createSelector(
  selectGlobalSubStore,
  globalState => globalState.errorBookmarkMessage,
);

const getBookmarkDetails = createSelector(
  selectGlobalSubStore,
  globalState => globalState.bookmarkDetails,
);
const isLoading = createSelector(
  selectGlobalSubStore,
  globalState => globalState.isLoading,
);

export {
  isBookmarkFound,
  isBookmarkError,
  getBookmarkMessage,
  getBookmarkDetails,
  isLoading,
};
