/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { connect } from 'react-redux';
import classNames from 'classnames';

import CSSModules from 'react-css-modules';

import { action } from '../../Actions/customerfbActions';

import Settings from '../common/settings/Settings';
import ErrorForm from '../common/error/Error';
import FormModal from '../common/form_modal/FormModal';

import Surveys from './components/Surveys';

import styles from './CustomerFeedback.css';

class CustomerFeedback extends Component {
  constructor(props) {
    super(props);
    this.state = {
      modalIsOpenSurvey: false,
      survey: {},
      typeModal: null,
      idSurvey: null,
      formValid: false,
      formular: {
        inputs: [],
        layoutButton: "",
        closeLibelle: "",
        showLibelle: true,
        isForm: "polling"
      },
      surveyInterval: ''
    };
    this.openModalSurvey = this.openModalSurvey.bind(this);
    this.createSurvey = this.createSurvey.bind(this);
    this.editSurvey = this.editSurvey.bind(this);
    this.exportSurvey = this.exportSurvey.bind(this);
    this.deleteSurvey = this.deleteSurvey.bind(this);
    this.initSurvey = this.initSurvey.bind(this);
    this.changeVisibility = this.changeVisibility.bind(this);
    this.closeModal = this.closeModal.bind(this);
    this.validateField = this.validateField.bind(this);
  }

  componentDidMount() {
    this.props.getRange();
    this.props.initSurveys();
    this.setState({
      surveyInterval: setInterval(() => {
        this.props.initSurveys();
      }, 10000)
    });
  }

  componentWillUnmount() {
    clearInterval(this.state.surveyInterval);
  }

  openModalSurvey(type, survey) {
    this.setState({
      formValid: false,
      modalIsOpenSurvey: true,
      typeModal: type,
      survey: {}
    });
    if (type !== 'Create') {
      this.initSurvey(survey);
    }
  }

  initSurvey(survey) {
    this.setState({
      idSurvey: survey.surveyid,
      survey: { ...survey, question1: survey.questions[0].title, question2: survey.questions[1].title || '', question3: survey.questions[2].title || '' }
    });
  }

  closeModal() {
    this.setState({
      modalIsOpenSurvey: false
    });
  }

  createSurvey(data) {
    this.props.createSurvey(data[0].value, data[1].value, data[2].value, data[3].value);
    this.closeModal();
  }

  editSurvey(data) {
    this.props.editSurvey(this.state.survey.surveyid, data[0].value, this.state.survey.questions[0].questionid, data[1].value, this.state.survey.questions[1].questionid, data[2].value, this.state.survey.questions[2].questionid, data[3].value, this.state.survey.allow);
    this.closeModal();
  }

  exportSurvey(data) {
    this.props.exportSurvey(data.surveyid);
  }

  deleteSurvey() {
    this.props.deleteSurvey(this.state.idSurvey);
    this.closeModal();
  }

  changeVisibility(state) {
    this.props.toggleSurvey(state.surveyid, !state.allow);
  }

  validateField(inputValues) {
    const regexSpace = /^\s*$/g;
    let validation;

    inputValues.forEach(item => {
      validation = {
        ...validation,
        [item.name]: item.value
      }
    });

    if (this.state.modalIsOpenSurvey && validation.title && validation.title !== '' && validation.question1 && validation.question1 !== '' && !(regexSpace.test(validation.question1))) {
      if (!validation.question2 && validation.question2 !== '' && !(regexSpace.test(validation.question2)) && validation.question3 && validation.question3 !== '' && !(regexSpace.test(validation.question3))) {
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

  getFormular() {
    if (this.state.typeModal === 'Delete') {
      return {
        ...this.state.formular,
        layoutButton: "Delete",
        closeLibelle: "Cancel"
      };
    } else {
      return {
        ...this.state.formular,
        inputs: [
          {
            label: 'Title of the survey',
            type: 'text',
            name: 'title',
            isMandatory: true
          },
          {
            label: 'Question 01',
            type: 'textarea',
            name: 'question1',
            isMandatory: true
          },
          {
            label: 'Question 02',
            type: 'textarea',
            name: 'question2',
            isMandatory: true
          },
          {
            label: 'Question 03',
            type: 'textarea',
            name: 'question3',
            isMandatory: true
          }
        ]
      };
    }
  }

  render() {
    const createActionButtons = {
      action: this.openModalSurvey,
      title: 'Create a survey',
      type: 'Create'
    };
    const modalSurveyTitle = this.state.typeModal + " a survey";
    const formularSurveyValue = this.getFormular();

    return (
      <div styleName="container">
        <Settings
          settingsData={this.props.openinghours}
          handleChange={this.props.setRange}
          button={createActionButtons}
          polling
        />
        <FormModal
          formularValue={formularSurveyValue}
          validateField={this.validateField}
          formValid={this.state.typeModal === 'Delete' ? true : this.state.formValid}
          handleSubmit={this.state.typeModal === "Delete" ? this.deleteSurvey : this.state.typeModal === "Edit" ? this.editSurvey : this.createSurvey}
          element={this.state.survey}
          modalIsOpen={this.state.modalIsOpenSurvey}
          closeModal={this.closeModal}
          title={modalSurveyTitle}
        />
        <div styleName={classNames({
          "error-container": true,
          "bottom": this.props.error
        })}>
          <ErrorForm />
        </div>
        <div styleName="content-body">
          { this.props.surveys && this.props.surveys.length > 0
            ?
            <Surveys data={this.props.surveys} actionSurvey={this.openModalSurvey} exportSurvey={this.exportSurvey} changeVisibility={this.changeVisibility} />
            :
            <h2 styleName="empty-title">No surveys available</h2>
          }
        </div>
      </div>
    );
  }
}

const mapStateToProps = ({ customer_fb }) => {
  return {
    surveys: customer_fb.surveyList.surveys,
    openinghours: customer_fb.openinghours,
    request_info: customer_fb.request_info,
    error: customer_fb.error
  };
};

const mapDispatchToProps = dispatch => ({
  initSurveys() {
    dispatch(action.fetchSurveys());
  },
  getRange() {
    dispatch(action.getOpeningHours());
  },
  async setRange(data) {
    await dispatch(action.setOpeningHours(data.start, data.end));
    await dispatch(action.getOpeningHours());
  },
  async createSurvey(title, question1, question2, question3) {
    await dispatch(action.createSurvey(title, question1, question2, question3));
    await dispatch(action.fetchSurveys());
  },
  async editSurvey(surveyId, title, questionid1, question1, questionid2, question2, questionid3, question3, allow) {
    await dispatch(action.editSurvey(surveyId, title, questionid1, question1, questionid2, question2, questionid3, question3, allow));
    await dispatch(action.fetchSurveys());
  },
  exportSurvey(surveyId) {
    dispatch(action.exportSurvey(surveyId));
  },
  async toggleSurvey(surveyId, allow) {
    await dispatch(action.toggleSurvey(surveyId, allow));
    await dispatch(action.fetchSurveys());
  },
  async deleteSurvey(surveyId) {
    await dispatch(action.deleteSurvey(surveyId));
    await dispatch(action.fetchSurveys());
  }
});

const ComponentCSS = CSSModules(CustomerFeedback, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default connect(mapStateToProps, mapDispatchToProps)(ComponentCSS);
