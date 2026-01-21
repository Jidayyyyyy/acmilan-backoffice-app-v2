import { combineReducers } from 'redux';
import { reducer as formReducer } from 'redux-form';

import login from './loginReducer';
import map_pois from './map_poisReducer';
import customer_fb from './customerfbReducer';
import notifs from './notificationsReducer';
import fotofan from './fotofanReducer';
import parkings from './parkingsReducer';
import quizzes from './triviaReducer';
import promotions from './informationOffersReducer';

export default combineReducers({
  login,
  map_pois,
  customer_fb,
  notifs,
  fotofan,
  parkings,
  promotions,
  quizzes,
  form: formReducer
});