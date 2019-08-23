import { types } from '../types';
import { motmsFormatter, matchesFormatter, lineupFormatter } from '../helper';

const manOfThenMatch_init = {
  motmList: null,
  matches: null,
  lineup: null,
  motm: {},
  request_info: "",
  error: null
};

export default function motm(state = manOfThenMatch_init, action) {
  switch (action.type) {
    case (types.motm_fetch + '_PENDING'):
    case (types.motm_create + '_PENDING'):
    case (types.motm_update + '_PENDING'):
    case (types.motm_delete + '_PENDING'):
    case (types.matches_fetch + '_PENDING'):
    case (types.lineup_fetch + '_PENDING'): {
      return {
        ...state,
        error: null
      };
    }
    case (types.motm_create + '_FULFILLED'):
    case (types.motm_update + '_FULFILLED'): {
      return {
        ...state,
        request_info: ''
      };
    }
    case (types.motm_delete + '_FULFILLED'):
    case (types.motm_fetch + '_FULFILLED'): {
        return {
          ...state,
          motmList: motmsFormatter(action.payload),
          request_info: '',
          motm: {},
        };
    }
    case (types.matches_fetch + '_FULFILLED'): {
        return {
          ...state,
          matches: matchesFormatter(action.payload),
          request_info: '',
          motm: {},
        };
    }
    case (types.lineup_fetch + '_FULFILLED'): {
        return {
          ...state,
          lineup: lineupFormatter(action.payload),
          request_info: '',
          motm: {},
        };
    }
    case (types.motm_fetch + '_REJECTED'):
    case (types.motm_create + '_REJECTED'):
    case (types.motm_update + '_REJECTED'):
    case (types.motm_delete + '_REJECTED'):
    case (types.matches_fetch + '_REJECTED'):
    case (types.lineup_fetch + '_REJECTED'): {
      return {
        ...state,
        error: action.payload.message
      };
    }
    default: {
      return state;
    }
  }
}