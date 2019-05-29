import { types } from '../types.js';

const customer_fb_init = {
  surveyList: [],
  openinghours: {
    start: "",
    end: ""
  },
  request_info: {},
  error: null
};

export default function customer_fb(state = customer_fb_init, action) {
  switch (action.type) {
    case (types.opening_hours_get + '_PENDING'):
    case (types.opening_hours_set + '_PENDING'):
    case (types.surveys_fetch + '_PENDING'):
    case (types.survey_create + '_PENDING'):
    case (types.survey_edit + '_PENDING'):
    case (types.survey_toggle + '_PENDING'):
    case (types.survey_export + '_PENDING'):
    case (types.survey_delete + '_PENDING'): {
      return {
        ...state,
        error: null
      };
    }
    case (types.opening_hours_get + '_FULFILLED'): {
      return { ...state, openinghours: action.payload };
    }
    case (types.surveys_fetch + '_FULFILLED'): {
      return { ...state, surveyList: action.payload };
    }
    case (types.opening_hours_set + '_FULFILLED'):
    case (types.survey_create + '_FULFILLED'):
    case (types.survey_edit + '_FULFILLED'):
    case (types.survey_toggle + '_FULFILLED'):
    case (types.survey_export + '_FULFILLED'):
    case (types.survey_delete + '_FULFILLED'): {
      return { ...state, request_info: '' };
    }
    case (types.opening_hours_get + '_REJECTED'):
    case (types.opening_hours_set + '_REJECTED'):
    case (types.surveys_fetch + '_REJECTED'):
    case (types.survey_create + '_REJECTED'):
    case (types.survey_edit + '_REJECTED'):
    case (types.survey_toggle + '_REJECTED'):
    case (types.survey_export + '_REJECTED'):
    case (types.survey_delete + '_REJECTED'): {
      return {
        ...state,
        error: action.payload.message
      };
    }
    default: {
      return { ...state };
    }
  }
}