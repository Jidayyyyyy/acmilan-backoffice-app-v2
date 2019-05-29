import { types } from '../types.js';
import { config } from '../config.js';
import { statusToError } from '../helper.js';

const fetchParkings = () => {
  return {
    type: types.parkings_fetch,
    payload: fetch(config.acmilan_address + "carparks", { method: 'GET', headers: {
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

const createParking = (data) => {
  const body = {
    name: data.name,
    capacity: data.capacity,
    description: data.description
  };

  return {
    type: types.parking_create,
    payload: fetch(config.acmilan_address + "carparks", { method: 'POST', body: JSON.stringify(body), headers: {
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

const updateParking = (data) => {
  let body = {};

  if (data.name) {
    body = {
      ...body,
      name: data.name
    };
  }

  if (data.capacity) {
    body = {
      ...body,
      capacity: data.capacity
    };
  }

  if (data.description) {
    body = {
      ...body,
      description: data.description
    };
  }

  return {
    type: types.parking_update,
    payload: fetch(config.acmilan_address + "carparks/" + data.id, { method: 'PUT', body: JSON.stringify(body), headers: {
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

const deleteParking = (id) => {
  return {
    type: types.parking_delete,
    payload: fetch(config.acmilan_address + "carparks/" + id, { method: 'DELETE', headers: {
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
  fetchParkings,
  createParking,
  updateParking,
  deleteParking
};
