import { types } from '../types.js';

const promotions_init = {
  promotionList: null,
  promotion: {},
  request_info: "",
  error: null
}

export default function promotions(state = promotions_init, action) {
  switch (action.type) {
    case (types.promotions_fetch + '_PENDING'):
    case (types.promotion_delete + '_PENDING'):
    case (types.promotion_update + '_PENDING'):
    case (types.promotion_create + '_PENDING'): {
      return {
        ...state,
        request_info: 'pending',
        error: null
      };
    }
    case (types.promotions_fetch + '_FULFILLED'):
    case (types.promotion_delete + '_FULFILLED'):
      {
        return {
          ...state,
          promotionList: action.payload,
          request_info: '',
          promotion: {}
        };
      }
    case (types.promotion_create + '_FULFILLED'): 
    case (types.promotion_update + '_FULFILLED'): {
      return {
        ...state,
        request_info: ''
      };
    }
    case (types.promotions_fetch + '_REJECTED'):
    case (types.promotion_delete + '_REJECTED'):
    case (types.promotion_update + '_REJECTED'):
    case (types.promotion_create + '_REJECTED'): {
      return {
        ...state,
        request_info: '',
        error: action.payload.message
      };
    }
    default: {
      return { ...state };
    }
  }
}
