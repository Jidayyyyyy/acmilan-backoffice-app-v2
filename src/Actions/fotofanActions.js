import { types } from '../types.js';
import { config } from '../config.js';
import { statusToError } from '../helper.js';

const fetchCategories = () => {
  return {
    type: types.f_categories_fetch,
    payload: fetch(config.fotofan_address + "1/categories", { method: 'GET', headers: {
      'Token': config.fotofan_token
    }}).then(res => {
      if (res.status !== 200) {
        return Promise.reject({ message: statusToError(res.status) });
      }
      console.log(res);

      return res.json();
    }).catch(err => {
      console.log(err);
      return Promise.reject(err);
    })
  };
}

const createCategory = (name) => {
  return {
    type: types.f_category_create,
    payload: fetch(config.fotofan_address + "1/categories", { method: 'POST', body: JSON.stringify({ name: name, order: 0 }), headers: {
      'Content-type': 'application/json',
      'Token': config.fotofan_token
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

const editCategory = (categoryId, name) => {
  return {
    type: types.f_category_edit,
    payload: fetch(config.fotofan_address + "1/categories/" + categoryId, { method: 'PUT', body: JSON.stringify({ name: name, order: 0 }), headers: {
      'Content-type': 'application/json',
      'Token': config.fotofan_token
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

const deleteCategory = (id) => {
  return {
    type: types.f_category_delete,
    payload: fetch(config.fotofan_address + "1/categories/" + id, { method: 'DELETE', headers: {
      'Token': config.fotofan_token
    }}).then(res => {
      if (res.status !== 200 && res.status !== 204) {
        return Promise.reject({ message: statusToError(res.status) });
      }

      return Promise.resolve();
    }).catch(err => {
      console.log(err);
      return Promise.reject(err);
    })
  };
}

const createSticker = (categoryId, name, file, ext) => {
  const filename = name ? name.split(' ').join('_') + ext : '';
  const body = {
    file: {
      buffer: file,
      filename: filename,
      mimetype: "image/*"
    }
  };

  return {
    type: types.sticker_create,
    payload: fetch(config.acmilan_address + "upload", { method: 'POST', body: JSON.stringify(body), headers: {
      'Content-type': 'application/json',
      'Token': localStorage.getItem('log')
    }}).then(res => {
      if (res.status !== 200) {
        return Promise.reject({ message: statusToError(res.status) });
      }

      return res.json().then(data => {
        const body = {
          type: "image",
          name: name,
          picture_url: data.file_path,
          order: 1,
          categoryId: categoryId,
          is_active: false
        };

        return fetch(config.fotofan_address + "1/stickers", { method: 'POST', body: JSON.stringify(body), headers: {
          'Content-type': 'application/json',
          'Token': config.fotofan_token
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

const editSticker = (categoryId, stickerId, name, file, ext, is_active) => {
  if (ext && ext !== '.') {
    const filename = name ? name.split(' ').join('_') + ext : '';
    const body = {
      file: {
        buffer: file,
        filename: filename,
        mimetype: "image/*"
      }
    };
  
    return {
      type: types.sticker_edit,
      payload: fetch(config.acmilan_address + "upload", { method: 'POST', body: JSON.stringify(body), headers: {
        'Content-type': 'application/json',
        'Token': localStorage.getItem('log')
      }}).then(res => {
        if (res.status !== 200) {
          return Promise.reject({ message: statusToError(res.status) });
        }
  
        return res.json().then(data => {
          const body = {
            type: "image",
            name: name,
            picture_url: data.file_path,
            order: 1,
            categoryId: categoryId,
            is_active: is_active
          };

          return fetch(config.fotofan_address + "1/stickers/" + stickerId, { method: 'PUT', body: JSON.stringify(body), headers: {
            'Content-type': 'application/json',
            'Token': config.fotofan_token
          } })
          .then(res => {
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
      type: "image",
      name: name,
      picture_url: file,
      order: 1,
      categoryId: categoryId,
      is_active: is_active
    };

    return {
      type: types.sticker_edit,
      payload: fetch(config.fotofan_address + "1/stickers/" + stickerId, { method: 'PUT', body: JSON.stringify(body), headers: {
        'Content-type': 'application/json',
        'Token': config.fotofan_token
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

const deleteSticker = (id) => {
  return {
    type: types.sticker_delete,
    payload: fetch(config.fotofan_address + "1/stickers/" + id, { method: 'DELETE', headers: {
      'Token': config.fotofan_token
    }}).then(res => {
      if (res.status !== 200 && res.status !== 204) {
        return Promise.reject({ message: statusToError(res.status) });
      }

      return Promise.resolve();
    }).catch(err => {
      console.log(err);
      return Promise.reject(err);
    })
  };
}

export const action = {
  fetchCategories,
  createCategory,
  editCategory,
  deleteCategory,
  createSticker,
  editSticker,
  deleteSticker
};
