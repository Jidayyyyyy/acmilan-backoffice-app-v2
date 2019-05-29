import { types } from '../types.js';

const map_pois_init = {
  categoryList: [],
  request_info: {},
  error: null
};

export default function map_pois(state = map_pois_init, action) {
  switch (action.type) {
    case (types.m_category_create + '_PENDING'):
    case (types.m_category_edit + '_PENDING'):
    case (types.m_category_delete + '_PENDING'):
    case (types.poi_create + '_PENDING'):
    case (types.poi_edit + '_PENDING'):
    case (types.poi_delete + '_PENDING'):
    case (types.bus_info + '_PENDING'): {
      return {
        ...state,
        error: null
      };
    }
    case (types.m_category_delete + '_FULFILLED'):
    case (types.m_categories_fetch + '_FULFILLED'): {
      return { ...state, categoryList: action.payload };
    }
    case (types.bus_info + '_FULFILLED'): {
      action.payload.unshift({
        "name": "Not a Bus Stop",
        "id": 0
      });

      return { ...state, bus_info: action.payload };
    }
    case (types.m_category_create + '_FULFILLED'):
    case (types.m_category_edit + '_FULFILLED'):
    case (types.poi_create + '_FULFILLED'):
    case (types.poi_edit + '_FULFILLED'):
    case (types.poi_delete + '_FULFILLED'): {
      return { ...state, request_info: '' };
    }
    case (types.m_categories_fetch + '_REJECTED'):
    case (types.m_category_create + '_REJECTED'):
    case (types.m_category_edit + '_REJECTED'):
    case (types.m_category_delete + '_REJECTED'):
    case (types.poi_create + '_REJECTED'):
    case (types.poi_edit + '_REJECTED'):
    case (types.poi_delete + '_REJECTED'):
    case (types.bus_info + '_REJECTED'): {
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
