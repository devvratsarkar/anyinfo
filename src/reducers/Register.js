import {Map} from 'immutable';

import {createReducer} from '../utils';
import {ActionTypes} from '../constants/actionTypes';

const initialRegisterState = Map({
  isUserRegister: false,
  errorRegisterMessage: {},
  isLoading: false,
  registerUserDetails: {},
  isRegisterError: false,
  userDetails: {},
  errorUserDetails: {},
  updateUser: {},
  isUserDetailsUpdated: false,
  errorUpdateUser: {},
});

export default {
  register: createReducer(initialRegisterState, {
    [ActionTypes.IS_LOADING]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isLoading', action.status);
      });
    },
    [ActionTypes.REGISTER_DETAILS]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isLoading', action.status);
        stateMap.set('registerUserDetails', action.data);
        stateMap.set('isUserRegister', true);
        stateMap.set('isRegisterError', false);
        stateMap.set('errorRegisterMessage', {});
      });
    },
    [ActionTypes.REGISTER_ERROR]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isRegisterError', true);
        stateMap.set('errorRegisterMessage', action.data);
        stateMap.set('isUserRegister', false);
        stateMap.set('registerUserDetails', {});
        stateMap.set('isLoading', action.status);
      });
    },
    [ActionTypes.USER_DETAILS]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('userDetails', action.data);
        stateMap.set('errorUserDetails', {});
        stateMap.set('isLoading', action.status);
      });
    },
    [ActionTypes.ERROR_USER_DETAILS]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('userDetails', {});
        stateMap.set('errorUserDetails', action.data);
        stateMap.set('isLoading', action.status);
      });
    },
    [ActionTypes.UPDATE_USER]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('updateUser', action.data);
        stateMap.set('errorUpdateUser', {});
        stateMap.set('isUserDetailsUpdated', true);
        stateMap.set('isLoading', action.status);
      });
    },
    [ActionTypes.ERROR_UPDATING_USER]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('updateUser', {});
        stateMap.set('errorUpdateUser', action.data);
        stateMap.set('isUserDetailsUpdated', false);
        stateMap.set('isLoading', action.status);
      });
    },
    [ActionTypes.RESET_REGISTER]: (state, action) => {
      return initialRegisterState;
    },
  }),
};
