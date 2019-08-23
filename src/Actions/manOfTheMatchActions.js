import moment from 'moment-timezone';
import { types } from '../types.js';
import { config } from '../config.js';
import { statusToError } from '../helper.js';

const fetchMotms = () => {
  return {
    type: types.motm_fetch,
    payload: fetch(config.motm_address, { method: 'GET', headers: {
      'Token': config.motm_token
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

const fetchMatches = () => {
  return {
    type: types.matches_fetch,
    payload: fetch(config.motm_address + 'matches', { method: 'GET', headers: {
      'Token': config.motm_token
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

const fetchLineup = () => {
  return {
    type: types.lineup_fetch,
    payload: fetch(config.motm_address + 'matches/lineup', { method: 'GET', headers: {
      'Token': config.motm_token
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

const createMotm = (data) => {
  const body = {
    start_date: moment.utc(data.start_date).format(),
    end_date: moment.utc(data.end_date).format(),
    match: data.match,
    lineUp: data['checkbox-list-limit'],
  };

  return {
    type: types.motm_create,
    payload: fetch(config.motm_address, { method: 'POST', body: JSON.stringify(body), headers: {
      'Content-type': 'application/json',
      'Token': config.motm_token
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

const updateMotm = (data) => {
  console.log(data);
  const body = {
    start_date: moment.utc(data.start_date).format(),
    end_date: moment.utc(data.end_date).format(),
    match: data.match,
    lineUp: data['checkbox-list-limit'],
  };

  return {
    type: types.motm_update,
    payload: fetch(config.motm_address + data.id, { method: 'PUT', body: JSON.stringify(body), headers: {
      'Content-type': 'application/json',
      'Token': config.motm_token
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

const deleteMotm = (id) => {
  return {
    type: types.motm_delete,
    payload: fetch(config.motm_address + id, { method: 'DELETE', headers: {
      'Token': config.motm_token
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
  fetchMotms,
  fetchMatches,
  fetchLineup,
  createMotm,
  updateMotm,
  deleteMotm,
};
