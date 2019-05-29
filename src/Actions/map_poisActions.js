import { types } from '../types.js';
import { config } from '../config.js';
import { statusToError } from '../helper.js';

const fetchCategories = () => {
  return {
    type: types.m_categories_fetch,
    payload: fetch(config.acmilan_address + "category", { method: 'GET', headers: {
      'Token': localStorage.getItem('log')
    }}).then(res => {
      if (res.status !== 200) {
        return Promise.reject({ message: statusToError(res.status) });
      }

      return res.json();
    }).catch(err => {
      console.log(err);
      return Promise.reject(err);
    })
  };
}

export const createCategory = (name, color, picto, ext) => {
  const filename = name ? name.split(' ').join('_') + ext : '';
  const body = {
    file: {
      buffer: picto,
      filename: filename,
      mimetype: "image/*"
    }
  };

  return {
    type: types.m_category_create,
    payload: fetch(config.acmilan_address + "upload", { method: 'POST', body: JSON.stringify(body), headers: {
      'Content-type': 'application/json',
      'Token': localStorage.getItem('log')
    }}).then(res => {
      if (res.status !== 200) {
        return Promise.reject({ message: statusToError(res.status) });
      }

      return res.json().then(data => {
        const body = {
          name: name,
          color: color,
          picto: data.file_path
        };

        return fetch(config.acmilan_address + "category", { method: 'POST', body: JSON.stringify(body), headers: {
          'Content-type': 'application/json',
          'Token': localStorage.getItem('log')
        }}).then(res => {
          if (res.status !== 200) {
            return Promise.reject({ message: statusToError(res.status) });
          }

          return Promise.resolve();
        }).catch(err => {
          console.log(err);
          return Promise.reject(err);
        });
      });
    }).catch(err => {
      console.log(err);
      return Promise.reject(err);
    })
  };
}

export const editCategory = (id, name, color, picto, ext) => {
  if (picto && (!picto.includes('') && !picto.includes(''))) {
    const filename = name ? name.split(' ').join('_') + ext : '';
    const body = {
      file: {
        buffer: picto,
        filename: filename,
        mimetype: "image/*"
      }
    };

    return {
      type: types.m_category_edit,
      payload: fetch(config.acmilan_address + "upload", { method: 'POST', body: JSON.stringify(body), headers: {
        'Content-type': 'application/json',
        'Token': localStorage.getItem('log')
      }}).then(res => {
        if (res.status !== 200) {
          return Promise.reject({ message: statusToError(res.status) });
        }

        return res.json().then(data => {
          const body = {
            name: name,
            color: color,
            picto: data.file_path
          };

          return fetch(config.acmilan_address + "category/" + id, { method: 'PUT', body: JSON.stringify(body), headers: {
            'Content-type': 'application/json',
            'Token': localStorage.getItem('log')
          }}).then(res => {
            if (res.status !== 200) {
              return Promise.reject({ message: statusToError(res.status) });
            }

            return Promise.resolve();
          }).catch(err => {
            console.log(err);
            return Promise.reject(err);
          });
        });
      }).catch(err => {
        console.log(err);
        return Promise.reject(err);
      })
    };
  } else {
    const body = {
      name: name,
      color: color,
      picto: picto
    };

    return {
      type: types.m_category_edit,
      payload: fetch(config.acmilan_address + "category/" + id, { method: 'PUT', body: JSON.stringify(body), headers: {
        'Content-type': 'application/json',
        'Token': localStorage.getItem('log')
      }}).then(res => {
        if (res.status !== 200) {
          return Promise.reject({ message: statusToError(res.status) });
        }

        return Promise.resolve();
      }).catch(err => {
        console.log(err);
        return Promise.reject(err);
      })
    };
  }
}

const deleteCategory = (id) => {
  return {
    type: types.m_category_delete,
    payload: fetch(config.acmilan_address + "category/" + id, { method: 'DELETE', headers: {
      'Token': localStorage.getItem('log')
    }}).then(res => {
      if (res.status !== 200) {
        return Promise.reject({ message: statusToError(res.status) });
      }

      return res.json();
    }).catch(err => {
      console.log(err);
      return Promise.reject(err);
    })
  };
}

const createPOI = (categoryId, title, description, image, level, bay, latitude, longitude, stop_id, is_bus_stop) => {
  const body = {
    title: title,
    description: description,
    image: image,
    level: level,
    bay: bay,
    latitude: latitude,
    longitude: longitude,
    stop_id: stop_id,
    is_bus_stop: is_bus_stop
  };

  return {
    type: types.poi_create,
    payload: fetch(config.acmilan_address + "category/" + categoryId + "/poi", { method: 'POST', body: JSON.stringify(body), headers: {
      'Content-type': 'application/json',
      'Token': localStorage.getItem('log')
    }}).then(res => {
      if (res.status !== 200) {
        return Promise.reject({ message: statusToError(res.status) });
      }

      return Promise.resolve();
    }).catch(err => {
      console.log(err);
      return Promise.reject(err);
    })
  };
}

const editPOI = (categoryId, poiId, catId, title, description, image, level, bay, latitude, longitude, stop_id, is_bus_stop) => {
  const body = {
    title: title,
    CatId: catId,
    description: description,
    image: image,
    level: level,
    bay: bay,
    latitude: latitude,
    longitude: longitude,
    stop_id: stop_id,
    is_bus_stop: is_bus_stop
  };

  return {
    type: types.poi_edit,
    payload: fetch(config.acmilan_address + "category/" + categoryId + "/poi/" + poiId, { method: 'PUT', body: JSON.stringify(body), headers: {
      'Content-type': 'application/json',
      'Token': localStorage.getItem('log')
    }}).then(res => {
      if (res.status !== 200) {
        return Promise.reject({ message: statusToError(res.status) });
      }

      return Promise.resolve();
    }).catch(err => {
      console.log(err);
      return Promise.reject(err);
    })
  };
}

const deletePOI = (categoryId, poiId) => {
  return {
    type: types.poi_delete,
    payload: fetch(config.acmilan_address + "category/" + categoryId + "/poi/" + poiId, { method: 'DELETE', headers: {
      'Token': localStorage.getItem('log')
    }}).then(res => {
      if (res.status !== 200) {
        return Promise.reject({ message: statusToError(res.status) });
      }

      return Promise.resolve({ message: 'POI deleted.'});
    }).catch(err => {
      console.log(err);
      return Promise.reject(err);
    })
  };
}

const getBusStopsInfos = () => {
  return {
    type: types.bus_info,
    payload: fetch(config.acmilan_address + "bus/info", { method: 'GET', headers: {
        'Token': localStorage.getItem('log')
      }
    }).then(res => {
      if (res.status !== 200) {
        return Promise.reject({ message: statusToError(res.status) });
      }

      return res.json();
    }).catch(err => {
      console.log(err);
      return Promise.reject(err);
    })
  };
};

export const action = {
  fetchCategories,
  createCategory,
  editCategory,
  deleteCategory,
  createPOI,
  editPOI,
  deletePOI,
  getBusStopsInfos
};
