import { applyMiddleware, compose, createStore } from 'redux';
import { connectRouter, routerMiddleware } from 'connected-react-router';

import { createLogger } from 'redux-logger';
import thunk from 'redux-thunk';
import promise from 'redux-promise-middleware';
import history from './history';

import reducer from './Reducers/index.js';

export default function configureStore(initialState) {
  let logger = '';
  let middleware = '';
  let reduxDevTool = '';
  if (process.env.NODE_ENV === 'development') {
    logger = createLogger();
    middleware = applyMiddleware(routerMiddleware(history), promise(), thunk, logger);
    reduxDevTool = window.__REDUX_DEVTOOLS_EXTENSION__;
  } else {
    middleware = applyMiddleware(routerMiddleware(history), promise(), thunk);
  }
  const createStoreWithMiddleware = reduxDevTool ?
    compose(middleware, reduxDevTool && reduxDevTool())
    :
    compose(middleware);

  return createStoreWithMiddleware(createStore)(connectRouter(history)(reducer), initialState);
}