import { types } from '../types.js';
import { config } from '../config.js';
import { statusToError } from '../helper.js';

const getOpeningHours = () => {
  return {
    type: types.opening_hours_get,
    payload: fetch(config.polling_address + "openinghours", { method: 'GET', headers: {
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

const setOpeningHours = (start, end) => {
  return {
    type: types.opening_hours_set,
    payload: fetch(config.polling_address + "openinghours", { method: 'PUT', body: JSON.stringify({ start: start, end: end }), headers: {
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

const fetchSurveys = () => {
  return {
    type: types.surveys_fetch,
    payload: fetch(config.polling_address + "survey/search", { method: 'POST', body: JSON.stringify({ sort: 'title:asc' }), headers: {
      'Content-type': 'application/json',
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

const createSurvey = (title, question1, question2, question3) => {
  return {
    type: types.survey_create,
    payload: fetch(config.polling_address + "survey", { method: 'POST', body: JSON.stringify({ title: title, question1: question1, question2: question2 || '', question3: question3 || '', allow: false }), headers: {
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

const editSurvey = (surveyId, title, questionid1, question1, questionid2, question2, questionid3, question3, allow) => {
  return {
    type: types.survey_edit,
    payload: fetch(config.polling_address + "survey/" + surveyId, { method: 'PUT', body: JSON.stringify({ title: title, idquestion1: questionid1, question1: question1, idquestion2: questionid2, question2: question2 || '', idquestion3: questionid3, question3: question3 || '', allow: allow }), headers: {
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

const toggleSurvey = (surveyId, allow) => {
  return {
    type: types.survey_toggle,
    payload: fetch(config.polling_address + "survey/toggle/" + surveyId, { method: 'PUT', body: JSON.stringify({ allow: allow }), headers: {
      'Content-type': 'application/json',
      'Token': localStorage.getItem('log')
    }}).then(res => {
      if (res.status !== 200) {
        if (res.status === 400) {
          return Promise.reject({ message: 'Only one activated survey allowed' });
        }
        return Promise.reject({ message: statusToError(res.status) });
      }

      return Promise.resolve();
    }).catch(err => {
      console.log(err);
      return Promise.reject(err);
    })
  };
}

const exportSurvey = (surveyId) => {
  return {
    type: types.survey_export,
    payload: fetch(config.polling_address + "survey/export/" + surveyId, { method: 'GET', headers: {
      'Token': localStorage.getItem('log')
    }}).then(res => {
      if (res.status !== 200) {
        if (res.status === 400) {
          return Promise.reject({ message: 'This survey has no feedback yet, therefore no CSV file can be generated' });
        }
        return Promise.reject({ message: statusToError(res.status) });
      }

      return res.text().then(data => {
        let link = document.createElement("a");
        link.setAttribute("href", 'data:text/csv;charset=utf-8, ' + data);
        link.setAttribute("download", "survey.csv");
        document.body.appendChild(link);
        link.click();

        return Promise.resolve();
      });
    }).catch(err => {
      console.log(err);
      return Promise.reject(err);
    })
  };
}

const deleteSurvey = (id) => {
  return {
    type: types.survey_delete,
    payload: fetch(config.polling_address + "survey/" + id, { method: 'DELETE', headers: {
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

export const action = {
  getOpeningHours,
  setOpeningHours,
  fetchSurveys,
  createSurvey,
  editSurvey,
  toggleSurvey,
  exportSurvey,
  deleteSurvey
};
