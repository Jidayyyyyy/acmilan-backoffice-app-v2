import { types } from '../types';

const login_init = {
  token: localStorage.getItem('log'),
  haveToken: localStorage.getItem('log') || false,
  error: null
};

export default function login(state = login_init, action) {
  switch (action.type) {
    case (types.login_unlog + '_PENDING'):
    case (types.login_connect + '_PENDING'): {
      return {
        ...state,
        error: null
      };
    }
    case (types.login_connect + '_FULFILLED'): {
      localStorage.setItem('log', action.payload.Token);
      return {
        ...state,
        token: action.payload.Token,
        haveToken: true,
        error: null
      };
    }
    case (types.login_unlog): {
      localStorage.removeItem('log');
      return {
        ...state,
        haveToken: false,
        error: null
      };
    }
    case (types.login_unlog + '_REJECTED'):
    case (types.login_connect + '_REJECTED'): {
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
