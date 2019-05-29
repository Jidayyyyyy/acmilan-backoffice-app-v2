import { types } from '../types.js';

const parkings_init = {
  parkingList: null,
  parking: {},
  request_info: "",
  error: null
};

export default function parkings(state = parkings_init, action) {
  switch (action.type) {
    case (types.parkings_fetch + '_PENDING'):
    case (types.parking_delete + '_PENDING'):
    case (types.parking_update + '_PENDING'):
    case (types.parking_create + '_PENDING'): {
      return {
        ...state,
        error: null
      };
    }
    case (types.parkings_fetch + '_FULFILLED'):
    case (types.parking_delete + '_FULFILLED'):{
        return {
          ...state,
          parkingList: action.payload,
          request_info: '',
          parking: {},
        };
      }
    case (types.parking_create + '_FULFILLED'):
    case (types.parking_update + '_FULFILLED'): {
      return {
        ...state,
        request_info: ''
      };
    }
    case (types.parkings_fetch + '_REJECTED'):
    case (types.parking_delete + '_REJECTED'):
    case (types.parking_update + '_REJECTED'):
    case (types.parking_create + '_REJECTED'): {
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