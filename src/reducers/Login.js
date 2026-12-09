import {Map} from 'immutable';

import {createReducer} from '../utils';
import {ActionTypes} from '../constants/actionTypes';

const initialLoginState = Map({
  isUserLoginIn: false,
  errorMessage: {},
  isLoading: false,
  userDetails: {},
  isError: false,
  token: '',
  tokenType: '',
  forgotPassword: {},
  errorForgotPassword: {},
  resetPassword: {},
  errorResetPassword: {},
  guestFlow: false,
});

export default {
  login: createReducer(initialLoginState, {
    [ActionTypes.IS_LOADING]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isLoading', action.status);
      });
    },
    [ActionTypes.LOGIN_DETAILS]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isLoading', action.status);
        stateMap.set('userDetails', action.data);
        stateMap.set('isUserLoginIn', true);
        stateMap.set('isError', false);
        stateMap.set('errorMessage', {});
        stateMap.set('guestFlow', false);
      });
    },
    [ActionTypes.ERROR]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('isError', true);
        stateMap.set('errorMessage', action.data);
        stateMap.set('isUserLoginIn', false);
        stateMap.set('userDetails', {});
        stateMap.set('isLoading', action.status);
        stateMap.set('guestFlow', false);
      });
    },
    [ActionTypes.RESET_LOGIN]: (state, action) => {
      console.log('REST_LOGIN_GOING_TO_END');
      return initialLoginState;
    },
    [ActionTypes.SAVE_TOKEN]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('token', action.payload.token);
        stateMap.set('tokenType', action.payload.tokenType);
      });
    },
    [ActionTypes.LOGIN_BY_TOKEN]: (state, action) => {
      if (state.get('guestFlow')) {
        return state;
      }
      return state.withMutations(stateMap => {
        stateMap.set('isUserLoginIn', action.status);
      });
    },
    [ActionTypes.FORGOT_PASSWORD]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('forgotPassword', action.data);
        stateMap.set('isLoading', action.status);
        stateMap.set('errorForgotPassword', {});
      });
    },
    [ActionTypes.ERROR_FORGOT_PASSWORD]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('errorForgotPassword', action.data);
        stateMap.set('isLoading', action.status);
        stateMap.set('forgotPassword', {});
      });
    },
    [ActionTypes.RESET_PASSWORD]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('resetPassword', action.data);
        stateMap.set('isLoading', action.status);
        stateMap.set('errorResetPassword', {});
      });
    },
    [ActionTypes.ERROR_RESET_PASSWORD]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('errorResetPassword', action.data);
        stateMap.set('isLoading', action.status);
        stateMap.set('resetPassword', {});
      });
    },
    [ActionTypes.LOGOUT]: (state, action) => {
      // console.log('action', action);
      return initialLoginState;
    },
    [ActionTypes.SKIP_FLOW]: (state, action) => {
      return state.withMutations(stateMap => {
        stateMap.set('guestFlow', true);
        stateMap.set('isUserLoginIn', false);
        stateMap.set('token', '');
        stateMap.set('tokenType', '');
        stateMap.set('userDetails', {});
        stateMap.set('isLoading', action.status);
      });
    },
  }),
};
