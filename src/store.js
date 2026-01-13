import { applyMiddleware, compose, createStore } from 'redux';

import { createLogger } from 'redux-logger';
import thunk from 'redux-thunk';
import promise from 'redux-promise-middleware';

import reducer from './Reducers/index.js';

export default function configureStore(initialState) {
  let logger = '';
  let middleware = '';
  let reduxDevTool = '';
  if (process.env.NODE_ENV === 'development') {
    logger = createLogger();
    middleware = applyMiddleware(promise(), thunk, logger);
    reduxDevTool = window.__REDUX_DEVTOOLS_EXTENSION__;
  } else {
    middleware = applyMiddleware(promise(), thunk);
  }
  const createStoreWithMiddleware = reduxDevTool ?
    compose(middleware, reduxDevTool && reduxDevTool())
    :
    compose(middleware);

  return createStoreWithMiddleware(createStore)(reducer, initialState);
}