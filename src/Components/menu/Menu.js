/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { NavLink, withRouter } from 'react-router-dom';

import CSSModules from 'react-css-modules';

import person from './img/person.svg';
import checklist from './img/checklist.svg';
import line from './img/line.svg';
import parking from './img/parking.svg';
import percent from './img/percent.svg';
import pois from './img/pois.svg';
import quizz from './img/quizz.svg';

import styles from './Menu.css';

class Menu extends Component {
  render() {
    return (
      <div styleName="container">
        <ul>
          <li styleName='menu-item'><NavLink to="/motm" activeClassName={this.props.styles['active']}>
          <img src={person} alt="Man of the Match" />
          Man of the Match
          </NavLink></li>
          <li styleName='menu-item'><NavLink to="/fotofan" activeClassName={this.props.styles['active']}>
          <img src={line} alt="Fotofan" />
          Fotofan
          </NavLink></li>
          { /* 
          <li styleName='menu-item'><NavLink to="/info-and-offers" activeClassName={this.props.styles['active']}>
          <img src={percent} alt="Info and offers" />
          Info and Offers
          </NavLink></li>
          <li styleName='menu-item'><NavLink to="/parking-management" activeClassName={this.props.styles['active']}>
          <img src={parking} alt="Parking Management" />
          Parking Management
          </NavLink></li>
          <li styleName='menu-item'><NavLink to="/customer-feedback" activeClassName={this.props.styles['active']}>
          <img src={checklist} alt="Customer Feedback" />
          Customer Feedback
          </NavLink></li>
          <li styleName='menu-item'><NavLink to="/map-pois" activeClassName={this.props.styles['active']}>
          <img src={pois} alt="Map POIs" />
          Map POIs</NavLink></li>
          <li styleName='menu-item'><NavLink to="/trivia-quizz" activeClassName={this.props.styles['active']}>
          <img src={quizz} alt="Trivia Quizz" />
          Trivia Quizz
          </NavLink></li>
          */ }
        </ul>
      </div>
    );
  }
}

export default withRouter(CSSModules(Menu, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' }));