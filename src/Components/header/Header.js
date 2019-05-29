/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import SVGInjector from "svg-injector";
import history from '../../history';

import CSSModules from 'react-css-modules';

import { action } from '../../Actions/loginActions';

import logo from './img/logo.svg';
import user from './img/user.svg';
import power from './img/power.svg';

import styles from './Header.css';

class Header extends Component {
  constructor(props) {
    super(props);
    this.logout = this.logout.bind(this);
  };
  
  componentDidMount() {
    const SVGsToInject = document.querySelectorAll('[data-ref]');
    SVGInjector(SVGsToInject);
  }

  logout() {
    this.props.logout();
    history.push('/login');
  }

  render() {
    return (
      <div styleName={this.props.haveToken ? "container" : "container logout"}>
        <div styleName="title-block">
          <div styleName="title-block-img">
            <img src={logo} alt="AC Milan Logo" />
          </div>
          <div styleName="title-block-text">
            <div>
              <span>AC Milan</span>
              <h1>Management Console</h1>
            </div>
          </div>
        </div>
        <div styleName="info-block">
          <div>
            { this.props.haveToken
              ?
              'Logged'
              :
              'Unlogged'
            }
          </div>
          <div styleName="info-block-profile">
            <img data-ref='svg' src={user} alt="AC Milan User" />
          </div>
          {
            this.props.haveToken &&
            <div styleName="info-block-offline" onClick={this.logout}>
              <img src={power} alt="Go offline" data-ref='svg' />
            </div>
          }
        </div>
      </div>
    );
  }
}

const mapStateToProps = ({ login }) => ({
  haveToken: login.haveToken
});

const mapDispatchToProps = dispatch => ({
  logout() {
    dispatch(action.logout());
  }
});

const ComponentCSS = CSSModules(Header, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(ComponentCSS));