/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { Route, Switch } from 'react-router-dom';

import CSSModules from 'react-css-modules';

import ReadNotifications from './components/ReadNotifications';
import CreateNotifications from './components/CreateNotifications';

import styles from './Notifications.css';

class Notifications extends Component {
  render() {
    return (
      <div styleName="container">
        <Switch>
          <Route exact path={this.props.match.url} render={({ match }) => (
            <ReadNotifications match={match} />
          )} />
          <Route exact path={this.props.match.url + "/new"} render={({ match }) => (
            <CreateNotifications match={match} />
          )} />
        </Switch>
      </div>
    );
  }
}

export default CSSModules(Notifications, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });