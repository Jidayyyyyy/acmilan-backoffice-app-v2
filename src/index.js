import React from 'react';
import { createRoot } from 'react-dom/client';

import 'react-datetime/css/react-datetime.css';
import './styles/index.css';
import './styles/colors.css';
import 'react-table/react-table.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-input-moment/css/input-moment.min.css'
import 'react-chat-elements/dist/main.css';

import configureStore from './store.js';
import { saveState, loadState } from './Reducers/local-storage';

import App from './App';
import throttle from 'lodash/throttle';
import { Router } from 'react-router-dom';
import { Provider } from 'react-redux';
import registerServiceWorker from './registerServiceWorker';
import history from './history';

const initialState = loadState();
const store = configureStore(initialState);

store.subscribe(throttle(() => {
  saveState({
    app: store.getState().app
  });
}, 1000));

const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  <Provider store={store}>
    <Router history={history}>
      <App />
    </Router>
  </Provider>
);
registerServiceWorker();
