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

const fetchFixtures = () => {
  return {
    type: types.fixtures_fetch,
    payload: fetch(config.motm_address + 'fixtures', { method: 'GET', headers: {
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

const fetchLineup = (matchid) => {
  return {
    type: types.fixtures_players_fetch,
    payload: fetch(`${config.motm_address}fixtures/${matchid}/players`, { method: 'GET', headers: {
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
    start_date: moment(data.start_date).format(),
    end_date: moment(data.end_date).format(),
    matchid: data.matchid,
    players: data.players,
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
    matchid: data.matchid,
    players: data['checkbox-list-limit'],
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
      else {
        return Promise.resolve();
      }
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
      else {
        return Promise.resolve(res.body);
      }
    }).catch(err => {
      console.log(err);
      return Promise.reject(err);
    })
  };
}

const setMotm = (motm) => {
  return {
    type: types.motm_set,
    payload: motm,
  }
}

const resetMotm = () => {
  return {
    type: types.motm_reset,
  }
}

export const action = {
  fetchMotms,
  fetchFixtures,
  fetchLineup,
  createMotm,
  updateMotm,
  deleteMotm,
  setMotm,
  resetMotm,
};