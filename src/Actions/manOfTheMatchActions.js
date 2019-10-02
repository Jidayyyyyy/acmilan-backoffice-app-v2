import moment from 'moment-timezone';
import { types } from '../types.js';
import { config } from '../config.js';
import { statusToError } from '../helper.js';

const getVotings = () => {
  return {
    type: types.motm_fetch,
    payload: fetch(`${config.motm_address}${config.motm_address.endsWith('/')?'':'/'}votings`, { method: 'GET', headers: {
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

const getGames = () => {
  return {
    type: types.fixtures_fetch,
    payload: fetch(`${config.motm_address}${config.motm_address.endsWith('/')?'':'/'}games`, { method: 'GET', headers: {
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

const getPlayers = (match_id) => {
  return {
    type: types.fixtures_players_fetch,
    payload: fetch(`${config.motm_address}${config.motm_address.endsWith('/')?'':'/'}games/${match_id}/players`, { method: 'GET', headers: {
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

const createVoting = (data) => {
  const body = {
    start_date: moment(data.start_date).format(),
    end_date: moment(data.end_date).format(),
    match_id: data.match_id,
    players: data.players
  };

  return {
    type: types.motm_create,
    payload: fetch(`${config.motm_address}${config.motm_address.endsWith('/')?'':'/'}votings`, { method: 'POST', body: JSON.stringify(body), headers: {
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

const updateVoting = (data) => {
  console.log(data);
  const body = {
    start_date: moment.utc(data.start_date).format(),
    end_date: moment.utc(data.end_date).format(),
    match_id: data.match_id,
    players: data.players
  };

  return {
    type: types.motm_update,
    payload: fetch(`${config.motm_address}${config.motm_address.endsWith('/')?'':'/'}votings/${data.id}`, { method: 'PUT', body: JSON.stringify(body), headers: {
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

const deleteVoting = (id) => {
  return {
    type: types.motm_delete,
    payload: fetch(`${config.motm_address}${config.motm_address.endsWith('/')?'':'/'}votings/${id}`, { method: 'DELETE', headers: {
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
  getVotings,
  getGames,
  getPlayers,
  createVoting,
  updateVoting,
  deleteVoting,
  setMotm,
  resetMotm
};