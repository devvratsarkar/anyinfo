/* eslint-disable prettier/prettier */
import {createStore, applyMiddleware, compose} from 'redux';
import createSagaMiddleware from 'redux-saga';
// import { composeWithDevTools } from 'redux-devtools-extension'

import saga from './sagas';

import {configureReducer} from './configureReducer';

const configureStore = () => {
  const sagaMiddleware = createSagaMiddleware();
  const reducer = configureReducer();
  const store = createStore(reducer, compose(applyMiddleware(sagaMiddleware)));

  sagaMiddleware.run(saga);
  return store;
};

export const store = configureStore();
