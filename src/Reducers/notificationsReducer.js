import { types } from '../types.js';

const notifs_init = {
  notifsList: [],
  request_info: {},
  error: null
};

export default function notifs(state = notifs_init, action) {
  switch (action.type) {
    case (types.notifs_fetch + '_PENDING'):
    case (types.notif_create + '_PENDING'): {
      return {
        ...state,
        error: null
      };
    }
    case (types.notifs_fetch + '_FULFILLED'): {
      return { ...state, notifsList: action.payload };
    }
    case (types.notif_create + '_FULFILLED'): {
      return { ...state, request_info: '' };
    }
    case (types.notifs_fetch + '_REJECTED'):
    case (types.notif_create + '_REJECTED'): {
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