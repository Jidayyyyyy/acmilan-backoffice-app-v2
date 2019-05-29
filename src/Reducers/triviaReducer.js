import { types } from '../types.js';

const quizzes_init = {
  quizzList: null,
  quizz: {},
  request_info: "",
  error: null
};

export default function quizzes(state = quizzes_init, action) {
  switch (action.type) {
    case (types.quizzes_fetch + '_PENDING'):
    case (types.quizzes_create + '_PENDING'):
    case (types.quizzes_edit + '_PENDING'):
    case (types.quizzes_delete + '_PENDING'): {
      return {
        ...state,
        error: null
      };
    }
    case (types.quizzes_fetch + '_FULFILLED'): {
        return {
          ...state,
          quizzList: action.payload,
          request_info: '',
          quizz: {}
        };
    }
    case (types.quizzes_create + '_FULFILLED'):
    case (types.quizzes_edit + '_FULFILLED'):
    case (types.quizzes_delete + '_FULFILLED'): {
      return {
        ...state,
        request_info: '',
        error: null
      }
    }
    case (types.quizzes_fetch + '_REJECTED'):
    case (types.quizzes_create + '_REJECTED'):
    case (types.quizzes_edit + '_REJECTED'):
    case (types.quizzes_delete + '_REJECTED'): {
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