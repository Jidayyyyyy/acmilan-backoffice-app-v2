import { types } from '../types.js';
import { config } from '../config.js';
import { statusToError } from '../helper.js';

const fetchPromotions = () => {
  return {
    type: types.promotions_fetch,
    payload: fetch(config.acmilan_address + "promotions", { method: 'GET', headers: {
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

const createPromotion = (bodyData) => {
  const ext = '.' + bodyData.image.split(';')[0].split('/')[1];
  const filename = bodyData.title.split(' ').join('_') + ext;
  const body = {
    file: {
      buffer: bodyData.image,
      filename: filename,
      mimetype: "image/*"
    }
  };

  return {
    type: types.promotion_create,
    payload: fetch(config.acmilan_address + "upload", { method: 'POST', body: JSON.stringify(body), headers: {
      'Content-type': 'application/json',
      'Token': localStorage.getItem('log')
    }}).then(res => {
      if (res.status !== 200) {
        return Promise.reject({ message: statusToError(res.status) });
      }

      return res.json().then(data => {
        const body = {
          active: false,
          end_date: bodyData.end_date,
          image: data.file_path,
          in_app_direction: bodyData.in_app_direction || "",
          push_notification: false,
          start_date: bodyData.start_date,
          title: bodyData.title,
          url: bodyData.url || ""
        };

        return fetch(config.acmilan_address + "promotions", { method: 'POST', body: JSON.stringify(body), headers: {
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

const updatePromotion = (bodyData) => {
  if (bodyData.image && (!bodyData.image.includes('') && !bodyData.image.includes(''))) {
    const ext = '.' + bodyData.image.split(';')[0].split('/')[1];
    const filename = bodyData.title.split(' ').join('_') + ext;
    const body = {
      file: {
        buffer: bodyData.image,
        filename: filename,
        mimetype: "image/*"
      }
    };
  
    return {
      type: types.promotion_update,
      payload: fetch(config.acmilan_address + "upload", { method: 'POST', body: JSON.stringify(body), headers: {
        'Content-type': 'application/json',
        'Token': localStorage.getItem('log')
      }}).then(res => {
        if (res.status !== 200) {
          return Promise.reject({ message: statusToError(res.status) });
        }
  
        return res.json().then(data => {
          const body = {
            ...bodyData,
            in_app_direction: bodyData.in_app_direction || "",
            url: bodyData.url || "",
            image: data.file_path
          };
  
          return fetch(config.acmilan_address + "promotions/" + bodyData.id, { method: 'PUT', body: JSON.stringify(body), headers: {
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
      ...bodyData,
      in_app_direction: bodyData.in_app_direction || "",
      url: bodyData.url || ""
    };

    return {
      type: types.promotion_update,
      payload: fetch(config.acmilan_address + "promotions/" + bodyData.id, { method: 'PUT', body: JSON.stringify(body), headers: {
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

const deletePromotion = (id) => {
  return {
    type: types.promotion_delete,
    payload: fetch(config.acmilan_address + "promotions/" + id, { method: 'DELETE', headers: {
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

export const action = {
  fetchPromotions,
  createPromotion,
  updatePromotion,
  deletePromotion
};
