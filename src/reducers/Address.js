import {Map} from 'immutable';

import {createReducer} from '../utils';
import {ActionTypes} from '../constants/actionTypes';

const initialAddressState = Map({
  isAddressFound: false,
  addressErrorMessage: {},
  isAddressLoading: false,
  addresses: [],
  isAddressError: false,
});

export default {
  address: createReducer(initialAddressState, {
    [ActionTypes.IS_ADDRESS_LOADING]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isAddressLoading', action.status);
      });
    },
    [ActionTypes.ADDRESSES]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isAddressLoading', action.status);
        stateMap.set('addresses', action.data.address);
        stateMap.set('isAddressError', false);
        stateMap.set('isAddressFound', true);
        stateMap.set('addressErrorMessage', {});
      });
    },
    [ActionTypes.ADDRESS_ERROR]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isAddressError', true);
        stateMap.set('addressErrorMessage', action.data);
        stateMap.set('addresses', []);
        stateMap.set('isAddressFound', false);
        stateMap.set('isAddressLoading', action.status);
      });
    },
  }),
};
