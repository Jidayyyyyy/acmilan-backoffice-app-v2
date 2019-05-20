/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { connect } from 'react-redux';
import history from '../../../history';

import CSSModules from 'react-css-modules';

import { action } from '../../../Actions/notificationsActions';

import NotifsTable from './NotifsTable';

import Search from '../../common/search/Search';
import ErrorForm from '../../common/error/Error';

import styles from '../Notifications.css';

class Notifications extends Component {
  constructor(props) {
    super(props);
    this.state = {
      pushInterval: ''
    };
  }

  componentDidMount() {
    this.props.initNotifs();
    this.setState({
      pushInterval: setInterval(() => {
        this.props.initNotifs();
      }, 10000)
    });
  }

  componentWillUnmount() {
    clearInterval(this.state.pushInterval);
  }

  pushHistory() {
    history.push('/push-notifications/new');
  }

  render() {
    const createActionButtons = [{
      action: this.pushHistory,
      title: 'Send a new push',
      type: ''
    }];

    return (
      <div styleName="container">
        <Search keys={['headings.en']} items={this.props.notifs.notifications} buttons={createActionButtons} />
        <ErrorForm />
        <div styleName="content-body">
          { this.props.notifs.notifications && this.props.notifs.notifications.length > 0
            ?
            <NotifsTable data={this.props.notifs.notifications} />
            :
            <h2 styleName="empty-title">No notifications available</h2>
          }
        </div>
      </div>
    );
  }
}

const mapStateToProps = ({ notifs }) => ({
  notifs: notifs.notifsList
});

const mapDispatchToProps = dispatch => ({
  initNotifs() {
    dispatch(action.fetchNotifications());
  }
});

const ComponentCSS = CSSModules(Notifications, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default connect(mapStateToProps, mapDispatchToProps)(ComponentCSS);
