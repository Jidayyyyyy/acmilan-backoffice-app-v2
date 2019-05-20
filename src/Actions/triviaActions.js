import { types } from '../types.js';
import { config } from '../config.js';
import { statusToError } from '../helper.js';

const fetchQuizzes = () => {
  return {
    type: types.quizzes_fetch,
    payload: fetch(config.trivia_address + "quizzes", { headers: {
      'Token': config.trivia_token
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

const createQuiz = (quiz) => {
  return {
    type: types.quizzes_create,
    payload: fetch(config.trivia_address + "quizzes/", { method: 'POST', body: JSON.stringify({ quiz: quiz }), headers: {
      'Token': config.trivia_token,
      'Content-Type': 'application/json'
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

const updateQuiz = (id, quiz) => {
  return {
    type: types.quizzes_edit,
    payload: fetch(config.trivia_address + "quizzes/" + id, { method: 'PUT', body: JSON.stringify({ quiz: quiz }), headers: {
      'Token': config.trivia_token,
      'Content-Type': 'application/json'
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

const toggleQuiz = (id, toggle) => {
  return {
    type: types.quizzes_edit,
    payload: fetch(config.trivia_address + "quizzes/" + id, { method: 'PATCH', body: toggle, headers: {
      'Token': config.trivia_token,
      'Content-Type': 'application/json'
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

const deleteQuiz = (id) => {
  return {
    type: types.quizzes_delete,
    payload: fetch(config.trivia_address + "quizzes/" + id, { method: 'DELETE', headers: {
      'Token': config.trivia_token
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

export const action = {
  fetchQuizzes,
  createQuiz,
  updateQuiz,
  toggleQuiz,
  deleteQuiz
};
