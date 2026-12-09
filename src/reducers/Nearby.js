import {Map} from 'immutable';

import {createReducer} from '../utils';
import {ActionTypes} from '../constants/actionTypes';
import {nearbyDetails} from '../selectors/Nearby';

const initialRegisterState = Map({
  isNearbyFound: false,
  errorNearbyMessage: {},
  isLoading: false,
  nearbyDetails: [],
  contactNo: '',
  isNearbyError: false,
  nextPageToken: '',
  bookmark: {},
});

export default {
  nearby: createReducer(initialRegisterState, {
    [ActionTypes.IS_LOADING]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isLoading', action.status);
      });
    },
    [ActionTypes.NEARBY_DATA]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isLoading', action.status);
        stateMap.set('nearbyDetails', action.data);
        stateMap.set('nextPageToken', action.nextPageToken);
        stateMap.set('isNearbyFound', true);
        stateMap.set('isNearbyError', false);
        stateMap.set('errorNearbyMessage', {});
      });
    },

    [ActionTypes.NEARBY_ERROR]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isNearbyError', true);
        stateMap.set('errorNearbyMessage', action.data);
        stateMap.set('nextPageToken', '');
        stateMap.set('isNearbyFound', false);
        stateMap.set('nearbyDetails', []);
        stateMap.set('isLoading', action.status);
      });
    },
    [ActionTypes.PROCEED_FOR_CALL]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('errorNearbyMessage', action.data);
        stateMap.set('contactNo', action.contactNo);
        stateMap.set('isLoading', action.status);
      });
    },
    [ActionTypes.BOOKMARK]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('errorNearbyMessage', action.data);
        stateMap.set('bookmark', action.data);
        stateMap.set('isLoading', action.status);
      });
    },
    [ActionTypes.RESET_NEARBY]: (state, action) => {
      return initialRegisterState;
    },
    [ActionTypes.SHOW_LOADER]: (state, action) => {
      // console.log('SHOW');
      return state.withMutations(stateMap => {
        stateMap.set('isLoading', true);
      });
    },
  }),
};
