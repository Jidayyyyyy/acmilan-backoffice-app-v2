/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { connect } from 'react-redux';
import moment from 'moment';
import history from '../../../history';

import CSSModules from 'react-css-modules';

import { action } from '../../../Actions/notificationsActions';
import { push_notifsConstants } from '../../../constants/push_notifsConstants';

import back from '../img/back.svg';

import Formular from '../../common/formular/Formular';

import styles from '../Notifications.css';

class CreateNotifications extends Component {
  constructor(props) {
    super(props);
    this.state = { 
      formValid: false,
      element: ''
    }
    this.handleSubmit = this.handleSubmit.bind(this);
    this.validateField = this.validateField.bind(this); 
  }

  pushHistory() {
    history.push('/push-notifications');
  }

  validateField(inputValues) {
    let validation = {};
    inputValues.forEach((item) => {
      validation = {
        ...validation,
        [item.name]: item.value
      };
    });

    if (validation.push_schedule && validation.push_title && validation.push_title.length > 0 && validation.push_message && validation.push_message.length > 0) {
      if ((validation.push_post_code && !/^\d+$/.test(validation.push_post_code)) || (validation.push_active_days && !/^\d+$/.test(validation.push_active_days)) || (validation.push_range && validation.push_range.start && !/^\d+$/.test(validation.push_range.start)) || (validation.push_range && validation.push_range.end && !/^\d+$/.test(validation.push_range.end))) {
        this.setState({ formValid: false });
      } else {
        this.setState({ formValid: true });
      }
    } else {
      this.setState({
        formValid: false
      });
    }
  }

  async handleSubmit(data) {
    let body;

    data.forEach(item => {
      body = {
        ...body,
        [item.name]: item.value
      };
    });

    if (body.push_schedule === 'immediate') {
      body.push_schedule = moment(Date.now()).format();
    } else {
      body.push_schedule = moment(body.push_schedule).tz('Etc/GMT').format();
    }
    
    await this.props.createNotification(body);
    history.push('/push-notifications');
  }

  render() {
    const formularValue = {
      layoutButton: "Submit",
      closeLibelle: "",
      showLibelle: true,
      isForm: "notifs",
      inputs: [
        {
          type: "checkbox",
          label: "Type",
          name: "push_type",
          options: [
            {
              name: "sfs_redevelopment",
              value: "sfs_redevelopment",
              label: "SFS redevelopment"
            },
            {
              name: "promotions_offers",
              value: "promotions_offers",
              label: "Promotions & Offers"
            },
            {
              name: "special_events_and_concerts",
              value: "special_events_and_concerts",
              label: "Special events and concerts"
            }
          ],
          isLarge: true
        },
        {
          type: "select",
          label: "Event",
          name: "push_event",
          options: push_notifsConstants.events
        },
        {
          type: "hidden",
          label: "",
          name: ""
        },
        {
          type: "list-checkbox",
          name: "push_teams",
          label: "Teams",
          options: push_notifsConstants.teams,
          isExtraLarge: true
        },
        {
          type: "text",
          label: "Post Code",
          name: "push_post_code"
        },
        {
          type: "range",
          label: "Age Range",
          name: "push_range",
          options: [
            {
              name: "push_range_start"
            },
            {
              name: "push_range_end"
            }
          ]
        },
        {
          type: "radio",
          label: "Status",
          name: "push_status",
          options: [
            {
              name: "status",
              value: "member",
              label: "Member"
            },
            {
              name: "status",
              value: "not_member",
              label: "Not member"
            }
          ]
        },
        {
          type: "number",
          label: "Active in the last",
          name: "push_active_days"
        },
        {
          type: "radio",
          label: "Finished Trivia Quiz",
          name: "push_finished_trivia",
          options: [
            {
              name: "finished_trivia",
              value: "yes",
              label: "Yes"
            },
            {
              name: "finished_trivia",
              value: "no",
              label: "No"
            },
            {
              name: "finished_trivia",
              value: "all",
              label: "All"
            }
          ],
          isLarge: true
        },
        {
          type: "select",
          label: "Landing Page",
          name: "push_landing",
          options: push_notifsConstants.landing_page
        },
        {
          type: "text",
          label: "Weblink",
          name: "push_weblink"
        },
        {
          type: "radio",
          label: "Schedule",
          name: "push_schedule",
          isMandatory: true,
          options: [
            {
              name: "schedule",
              value: "immediate",
              label: "Send immediatly"
            },
            {
              name: "schedule",
              value: "specific_time",
              label: "Send the message at",
              option: {
                type: "datetime-local",
                name: "timezone",
                label: "in the local timezone"
              }
            }
          ],
          isLarge: true
        },
        {
          type: "text",
          label: "Title",
          name: "push_title",
          isMandatory: true,
          isMedium: true
        },
        {
          type: "textarea",
          label: "Message",
          name: "push_message",
          isMandatory: true,
          isMedium: true
        },
        {
          type: "text",
          label: "Location",
          placeholder: 'Longitude',
          name: "push_longitude",
          isSmallMedium: true
        },
        {
          type: "text",
          name: "push_latitude",
          placeholder: 'Latitude',
          isSmallMedium: true
        },
        {
          type: "text",
          name: "push_radius",
          placeholder: 'Radius',
          isSmallMedium: true
        },
        {
          type: "text",
          label: "Media",
          name: "push_media",
          isMedium: true
        },
      ]
    };

    return (
      <div styleName="container">
        <div styleName="redirect-container">
          <div styleName="redirect-button" onClick={() => this.pushHistory()}>
            <img src={back} alt="Back" />
          </div>
          <div styleName="redirect-title">
            <h3>Back to push notifications</h3>
          </div>
        </div>
        <div styleName="form-container">
          <Formular
            formularValue={formularValue}
            validateField={this.validateField}
            formValid={this.state.formValid}
            element={this.state.element}
            handleSubmit={this.handleSubmit}
          />
        </div>
      </div>
    )
  }
}

const mapDispatchToProps = dispatch => ({
  createNotification(body) {
    dispatch(action.createNotification(body));
  }
});

const ComponentCSS = CSSModules(CreateNotifications, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default connect(null, mapDispatchToProps)(ComponentCSS);