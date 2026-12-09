import {Map} from 'immutable';

import {createReducer} from '../utils';
import {ActionTypes} from '../constants/actionTypes';
import {nearbyDetails} from '../selectors/Nearby';

const initialBookmarkState = Map({
  isBookmarkFound: false,
  errorBookmarkMessage: {},
  isLoading: false,
  bookmarkDetails: [],
  isBookmarkError: false,
});

export default {
  bookmark: createReducer(initialBookmarkState, {
    [ActionTypes.IS_LOADING]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isLoading', action.status);
      });
    },
    [ActionTypes.BOOKMARKS]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isLoading', action.status);
        stateMap.set('bookmarkDetails', action.data);
        stateMap.set('isBookmarkFound', true);
        stateMap.set('isBookmarkError', false);
        stateMap.set('errorBookmarkMessage', {});
      });
    },

    [ActionTypes.BOOKMARK]: (state, action) => {
      if (!Array.isArray(action.data)) return state;
      return state.withMutations(stateMap => {
        stateMap.set('isLoading', false);
        stateMap.set('bookmarkDetails', action.data);
        stateMap.set('isBookmarkFound', true);
        stateMap.set('isBookmarkError', false);
      });
    },

    [ActionTypes.BOOKMARK_ERROR]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isBookmarkError', true);
        stateMap.set('errorBookmarkMessage', action.data);
        stateMap.set('isBookmarkFound', false);
        stateMap.set('bookmarkDetails', []);
        stateMap.set('isLoading', action.status);
      });
    },

    [ActionTypes.RESET_BOOKMARK]: (state, action) => {
      return initialBookmarkState;
    },
  }),
};
