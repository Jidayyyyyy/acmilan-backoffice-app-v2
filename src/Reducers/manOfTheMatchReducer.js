import { types } from '../types';
import { motmsFormatter, fixturesFormatter, lineupFormatter } from '../helper';

const manOfThenMatch_init = {
  motmList: null,
  matches: null,
  lineup: [],
  motm: null,
  request_info: "",
  error: null
};

export default function motm(state = manOfThenMatch_init, action) {
  switch (action.type) {
    case (types.motm_fetch + '_PENDING'):
    case (types.motm_create + '_PENDING'):
    case (types.motm_update + '_PENDING'):
    case (types.motm_delete + '_PENDING'):
    case (types.fixtures_fetch + '_PENDING'):
    case (types.fixtures_players_fetch + '_PENDING'): {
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
    case (types.motm_delete + '_FULFILLED'): return {
      ...state,
      request_info: '',
    };
    case (types.motm_fetch + '_FULFILLED'): {
        return {
          ...state,
          motmList: motmsFormatter(action.payload),
          request_info: '',
        };
    }
    case (types.fixtures_fetch + '_FULFILLED'): {
        return {
          ...state,
          matches: fixturesFormatter(action.payload),
          request_info: '',
        };
    }
    case (types.fixtures_players_fetch + '_FULFILLED'): {
        return {
          ...state,
          lineup: lineupFormatter(action.payload),
          request_info: '',
        };
    }
    case (types.motm_fetch + '_REJECTED'):
    case (types.motm_create + '_REJECTED'):
    case (types.motm_update + '_REJECTED'):
    case (types.motm_delete + '_REJECTED'):
    case (types.fixtures_fetch + '_REJECTED'):
    case (types.fixtures_players_fetch + '_REJECTED'): {
      return {
        ...state,
        error: action.payload.message
      };
    }
    case (types.motm_set): {
      return {
        ...state,
        motm: action.payload
      };
    }
    case (types.motm_reset): {
      return {
        ...state,
        motm: null
      };
    }
    default: {
      return state;
    }
  }
}