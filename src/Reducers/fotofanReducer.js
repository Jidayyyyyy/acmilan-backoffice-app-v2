import { types } from '../types.js';

const fotofan_init = {
  fotofan: {
    id: '',
    categoryList: []
  },
  request_info: {},
  error: null
};

export default function fotofan(state = fotofan_init, action) {
  switch (action.type) {
    case (types.f_category_create + '_PENDING'):
    case (types.f_category_edit + '_PENDING'):
    case (types.f_category_delete + '_PENDING'):
    case (types.sticker_create + '_PENDING'):
    case (types.sticker_edit + '_PENDING'):
    case (types.sticker_delete + '_PENDING'): {
      return {
        ...state,
        error: null
      };
    }
    case (types.f_category_delete + '_FULFILLED'):
    case (types.f_categories_fetch + '_FULFILLED'): {
      return { ...state, categoryList: action.payload };
    }
    case (types.f_category_create + '_FULFILLED'):
    case (types.f_category_edit + '_FULFILLED'):
    case (types.sticker_create + '_FULFILLED'):
    case (types.sticker_edit + '_FULFILLED'):
    case (types.sticker_delete + '_FULFILLED'): {
      return { ...state, request_info: '' };
    }
    case (types.f_categories_fetch + '_REJECTED'):
    case (types.f_category_create + '_REJECTED'):
    case (types.f_category_edit + '_REJECTED'):
    case (types.f_category_delete + '_REJECTED'):
    case (types.sticker_create + '_REJECTED'):
    case (types.sticker_edit + '_REJECTED'):
    case (types.sticker_delete + '_REJECTED'): {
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