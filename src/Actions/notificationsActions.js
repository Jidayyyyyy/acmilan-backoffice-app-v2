import { types } from '../types.js';
import { config } from '../config.js';
import { statusToError } from '../helper.js';

import moment from 'moment';

const fetchNotifications = () => {
  return {
    type: types.notifs_fetch,
    payload: fetch(config.one_signal + `?app_id=${config.app_id}`, { method: 'GET', headers: {
      'Authorization': `Basic ${config.api_key}`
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

const createNotification = (data) => {
  let body = {
    app_id: config.app_id,
    isIos: true,
    isAndroid: true,
    ios_badgeType: 'SetTo',
    ios_badgeCount: '1',
    contents: { en: data.push_message || data.message },
    headings: { en: data.push_title || data.title },
    filters: [],
    send_after: data.schedule || data.push_schedule || moment(Date.now()).format()
  };

  if (data.push_type && data.push_type.length > 0) {
    data.push_type.forEach(type => {
      body.filters.push({
        field: 'tag',
        key: type,
        relation: '=',
        value: 'true'
      });
    });
  }

  if (data.push_event && data.push_event.length > 0) {
    body.filters.push({
      field: 'tag',
      key: `event_${data.push_event}`,
      relation: '=',
      value: 'true'
    });
  }

  if (data.push_status && data.push_status.length > 0) {
    body.filters.push({
      field: 'tag',
      key: `membership_${data.push_status}`,
      relation: '=',
      value: 'true'
    });
  }

  if (data.push_finished_trivia && data.push_finished_trivia.length > 0) {
    body.filters.push({
      field: 'tag',
      key: `finished-trivia_${data.push_finished_trivia}`,
      relation: '=',
      value: 'true'
    });
  }

  if (data.push_active_days && data.push_active_days.length > 0) {
    body.filters.push({
      field: 'tag',
      key: `active-days_${data.push_active_days}`,
      relation: '=',
      value: 'true'
    });
  }

  if (data.push_teams && data.push_teams.length > 0) {
    data.push_teams.forEach(team => {
      body.filters.push({
        field: 'tag',
        key: `team_${team}`,
        relation: '=',
        value: 'true'
      });
    });
  }

  if (data.push_range && data.push_range.start && data.push_range.end) {
    const begin_date = moment().subtract(data.push_range.start, 'years').format('x');
    const end_date = moment().subtract(data.push_range.end, 'years').format('x');

    body.filters.push({
      field: 'tag',
      relation: '>',
      key: 'birthdate',
      value: begin_date
    }, { operator: 'AND' }, {
      field: 'tag',
      relation: '<',
      key: 'birthdate',
      value: end_date
    });
  }

  if (data.push_post_code && data.push_post_code.length > 0) {
    body.filters.push({
      field: 'tag',
      relation: '=',
      key: `postcode_${data.push_post_code}`,
      value: 'true'
    });
  }

  if ((data.latitude || data.push_latitude) && (data.longitude || data.push_longitude) && (data.radius || data.push_radius)) {
    body.filters.push({
      field: 'location',
      lat: data.latitude || data.push_latitude,
      long: data.longitude || data.push_longitude,
      radius: data.radius || data.push_radius
    });
  }

  if (data.push_weblink) {
    body.data = { ...body.data, url: data.push_weblink, tagName: 'webview' };
  }

  if (data.push_landing) {
    body.data = { ...body.data, tagName: data.push_landing };
  }

  if (data.media || data.push_media) {
    body.data = { ...body.data, media_url: data.media || data.push_media };
  }

  if (body.filters.length === 0) {
    delete body.filters;
    body.included_segments = ['All'];
  }

  return {
    type: types.notif_create,
    payload: fetch(config.one_signal, { method: 'POST', body: JSON.stringify(body), headers: {
      'Content-type': 'application/json',
      'Authorization': `Basic ${config.api_key}`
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
  fetchNotifications,
  createNotification
};
