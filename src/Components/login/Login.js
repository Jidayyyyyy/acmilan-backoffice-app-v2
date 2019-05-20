/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { connect } from 'react-redux';

import CSSModules from 'react-css-modules';

import { action } from '../../Actions/loginActions';

import Formular from '../common/formular/Formular';

import loginImage from './img/login.svg';

import styles from './Login.css';

class Login extends Component {
  constructor(props) {
    super(props)
    this.state = {
      haveToken: false,
      formValid: false,
      error: null,
      formularValue : {
        inputs: [
          {
            type: "text",
            label: "Login",
            name: "login",
            isLogin: true
          },
          {
            type: "password",
            label: "Password",
            name: "password",
            isLogin: true
          }
        ],
        layoutButton: "Submit",
        isForm: "login"
      }
    }
    this.validateField = this.validateField.bind(this);
    this.login = this.login.bind(this);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.haveToken !== this.props.haveToken) {
      this.setState({ haveToken: this.props.haveToken });
    }

    if (prevProps.error !== this.props.error) {
      this.setState({ error: this.props.error });
    }
  }

  validateField(inputValues) {
    let validation = {};

    inputValues.forEach(item => {
      validation = {
        ...validation,
        [item.name]: item.value
      };
    });

    if (validation.login && validation.login.length > 0 && validation.password && validation.password.length > 0 ) {
      this.setState({ formValid: true });
    } else {
      this.setState({ formValid: false });
    }
  }

  login(data) {
    const body = {
      username: data[0].value,
      password: data[1].value
    };

    this.props.login(body);
  }

  render() {
    const { error, formValid, formularValue } = this.state;

    return (
      <div styleName="container">
        <div styleName="formLogin">
          <div styleName="modal-header">
            <img styleName="headerFormImg" src={loginImage} alt="Login" />
            <span>Login</span>
          </div>
          <Formular
            formularValue={formularValue}
            validateField={this.validateField}
            formValid={formValid}
            handleSubmit={this.login}
            error={error}
          />
        </div>
      </div>
    );
  }
}

const mapStateToProps = ({ login }) => ({
  haveToken: login.haveToken,
  error: login.error
});

const mapDispatchToProps = dispatch => ({
  login(body) {
    dispatch(action.login(body));
  }
});

const ComponentCSS = CSSModules(Login, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default connect(mapStateToProps, mapDispatchToProps)(ComponentCSS);
