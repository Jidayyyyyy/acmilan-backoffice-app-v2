/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { InputMoment } from 'react-input-moment';
import moment from 'moment';

import CSSModules from 'react-css-modules';

import ActionButton from '../../common/actionbutton/ActionButton';

import calendar from './img/calendar.svg';
import validate from './img/validate.svg';

import styles from './Settings.css';

class Settings extends Component {
  constructor(props) {
    super(props);
    this.state = {
      startDate: moment(),
      endDate: moment(),
      startCalendar: false,
      endCalendar: false
    };
    this.setValues = this.setValues.bind(this);
    this.handleValues = this.handleValues.bind(this);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.settingsData !== this.props.settingsData) {
      const start = moment(this.props.settingsData.start).unix();
      const end = moment(this.props.settingsData.end).unix();

      this.setState({
        startDate: moment.unix(start),
        endDate: moment.unix(end)
      });
    }
  }

  displayCalendar(e) {
    e.preventDefault();
    let type = e.target.childNodes[0] ? e.target.childNodes[0].id : e.target.id;

    if (this.state[`${type}Calendar`]) {
      this.setState({
        startCalendar: false,
        endCalendar: false
      });
    } else {
      if (type === 'start') {
        this.setState({
          [`${type}Calendar`]: true,
          endCalendar: false
        });
      } else if (type === 'end') {
        this.setState({
          [`${type}Calendar`]: true,
          startCalendar: false
        });
      } 
    }
  }

  getCalendar(type) {
    if (this.state[`${type}Calendar`]) {
      return (
        <div styleName="settings-calendar">
          <InputMoment
            moment={this.state[type+'Date']}
            onChange={(value)=>this.setValues(value,type)}
            locale="en"
          />
        </div>   
      );
    }
    return null;     
  }

  async setValues(value, type) {
    await this.setState({
      [`${type}Date`]: value
    });
    if (this.props.fetchRange) {
      this.props.fetchRange(this.state.startDate.unix(), this.state.endDate.unix());
    }
  }

  handleValues(){
    if (this.props.handleChange) {
      const start = this.state.startDate.unix();
      const end = this.state.endDate.unix();
      const values = {
        start: moment.unix(start).utc().format(),
        end: moment.unix(end).utc().format()
      };

      this.props.handleChange(values);
    }
  }

  render() {
    const fullStartDate = this.state.startDate.format("DD/MM/YY hh:mmA");
    const fullEndDate = this.state.endDate.format("DD/MM/YY hh:mmA");

    if (this.props.fetchRange) {
      let visitors;

      if (this.props.points && this.props.points.length > 0) {
        visitors = Math.ceil(this.props.points.length / (4 * ((this.state.endDate.unix() / 3600) - (this.state.startDate.unix() / 3600))));
      }
      if (isNaN(visitors)) {
        visitors = 0;
      }

      return (
        <div styleName="settings-container">
          <div styleName="settings-date">
            Date Range
            <div styleName="settings-info" onClick={e => this.displayCalendar(e)}>
              <img src={calendar} id="start" alt="Calendar" />
              {fullStartDate}
              {this.getCalendar('start')}
            </div>
            <div styleName="settings-info" onClick={e => this.displayCalendar(e)}>
              <img src={calendar} id="end" alt="Calendar" />
              {fullEndDate}
              {this.getCalendar('end')}
            </div>
          </div>
          <div styleName="settings-details">
            Visitors
            <div styleName="settings-info">{visitors}</div>
          </div>
        </div>
      );
    } else if (this.props.polling) {
      return (
        <div styleName="cf-settings-container">
          <div styleName="cf-settings-date">
            From
            <div styleName="cf-settings-info" onClick={e => this.displayCalendar(e)}>
              <img src={calendar} id="start" alt="Calendar" />
              {fullStartDate}
              {this.getCalendar('start')}
            </div>
            to
            <div styleName="cf-settings-info" onClick={e => this.displayCalendar(e)}>
              <img src={calendar} id="end" alt="Calendar" />
              {fullEndDate}
              {this.getCalendar('end')}
            </div>
            <ActionButton action={() => this.handleValues()} title="" image={validate} name="image-button" small/>
          </div>
          <div styleName="cf-settings-action">
            <ActionButton action={() => this.props.button.action(this.props.button.type)} title={this.props.button.title}/>
          </div>
        </div>
      );
    } else {
      return (
        <div styleName="container-hours">
          <div styleName="settings-title">
            Select today&apos;s opening hours for the Live Support feature
          </div>
          <div styleName="settings-info-hours">
            From
            <div styleName="settings-info" onClick={e => this.displayCalendar(e)}>
              <img src={calendar} id="start" alt="Calendar" />
              {fullStartDate}
              {this.getCalendar('start')}
            </div>
            to
            <div styleName="settings-info" onClick={e => this.displayCalendar(e)}>
              <img src={calendar} id="end" alt="Calendar" />
              {fullEndDate}
              {this.getCalendar('end')}
            </div>
            <ActionButton action={() => this.handleValues()} title="" image={validate} name="image-button" small/>
          </div>
        </div>
      );
    }
  }
}

export default CSSModules(Settings, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });
