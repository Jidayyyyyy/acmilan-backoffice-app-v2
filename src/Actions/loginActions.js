import { types } from '../types.js';
import { config } from '../config.js';
import { statusToError } from '../helper.js';

const login = (data) => {
	const body = {
		username: data.username,
		password: data.password
	};

	return {
		type: types.login_connect,
		payload: fetch(config.acmilan_address + "login", { method: 'POST', body: JSON.stringify(body), headers: {
			'Content-type': 'application/json'
		}}).then(res => {
			if (res.status !== 200) {
				return Promise.reject({ message: statusToError(res.status) });
			}

			return Promise.resolve(res.json());
		}).catch(err => {
			console.log(err);
			return Promise.reject(err);
		})
	};
}

const logout = () => {
	return {
		type: types.login_unlog,
		payload: ''
	};
}

export const action = {
	login,
	logout
};
