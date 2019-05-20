/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { Route, Switch as NavSwitch, NavLink, withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import Switch from "react-switch";
import history from '../../history';
import SVGInjector from "svg-injector";

import CSSModules from 'react-css-modules';

import { action } from '../../Actions/triviaActions';

import NewQuiz from './components/NewQuiz';
import ReadQuiz from './components/ReadQuiz';
import FormModal from '../common/form_modal/FormModal';

import bin from './img/bin.svg';

import styles from './TriviaQuizz.css';

class TriviaQuizz extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isEdit: false,
      quiz: {},
      modalIsOpen: false,
      isFormValid: false,
      errors: []
    };
    this.form = React.createRef();
    this.handleSubmit = this.handleSubmit.bind(this);
    this.editState = this.editState.bind(this);
    this.deleteQuiz = this.deleteQuiz.bind(this);
    this.showModal = this.showModal.bind(this);
    this.closeModal = this.closeModal.bind(this);
    this.resetErrors = this.resetErrors.bind(this);
  }

  componentDidMount() {
    this.props.initQuizzes();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.quizzes !== this.props.quizzes) {
      const SVGsToInject = document.querySelectorAll('[data-ref]');
      SVGInjector(SVGsToInject);
    }
  }

  async handleSubmit(data) {
    let quiz = {};
    quiz.quizzes = [{}];
    quiz.quizzes[0].questions = [];

    quiz.id = data.id;
    quiz.title = data.quizName;
    quiz.picture_url = data.BackgroundQuiz;
    quiz.is_enabled = false;

    quiz.quizzes[0].id = data.l_quiz_id;
    quiz.quizzes[0].title = data.quizName;
    quiz.quizzes[0].lang = 'en-EN';

    for (let i = 1; i < 51; i++) {
      if (data[`adultQuestion_${i}`] || data[`adultQuestion_${i}`] === null) {
        quiz.quizzes[0].questions.push({
          id: data[`adultQuestion_${i}_id`],
          title: data[`adultQuestion_${i}`],
          type: 'adult',
          answers: []
        });
        
        for (let n = 1; n < 5; n++) {
          if (data[`adult_${n}_${i}_answerName`] || data[`adult_${n}_${i}_answerName`] === null) {
            quiz.quizzes[0].questions[quiz.quizzes[0].questions.length - 1].answers.push({
              id: data[`adult_${n}_${i}_answerId`],
              picture_url: data[`adult_${n}_${i}_answerUrl`],
              title: data[`adult_${n}_${i}_answerName`],
              is_correct: data[`adult_${n}_${i}_answerIsCorrect`] || false
            });
          }
        }
      }
    }
    for (let i = 1; i < 51; i++) {
      if (data[`childQuestion_${i}`] || data[`childQuestion_${i}`] === null) {
        quiz.quizzes[0].questions.push({
          id: data[`childQuestion_${i}_id`],
          title: data[`childQuestion_${i}`],
          type: 'child',
          answers: []
        });

        for (let n = 1; n < 5; n++) {
          if (data[`child_${n}_${i}_answerName`] || data[`child_${n}_${i}_answerName`] === null) {
            quiz.quizzes[0].questions[quiz.quizzes[0].questions.length - 1].answers.push({
              id: data[`child_${n}_${i}_answerId`],
              picture_url: data[`child_${n}_${i}_answerUrl`],
              title: data[`child_${n}_${i}_answerName`],
              is_correct: data[`child_${n}_${i}_answerIsCorrect`] || false
            });
          }
        }
      }
    }

    await this.checkForm(quiz);

    if (this.state.isFormValid && this.state.errors.length === 0) {
      if (this.state.isEdit) {
        await this.props.updateQuiz(quiz.id, quiz);
      } else {
        await this.props.createQuiz(quiz);
      }
      history.push('/trivia-quizz');
    }
  }

  checkForm(quiz) {
    let errors = [];
    
    if (!quiz.title) {
      errors.push('No Quiz name');
    }
    if (quiz.quizzes[0].questions.length === 0) {
      errors.push('Add at least one question');
    } else {
      quiz.quizzes[0].questions.forEach(question => {
        if (question.title === '' && !errors.includes('Questions must have non empty title')) {
          errors.push('Questions must have non empty title');
        }

        if (question.answers.length === 2 && (question.answers[0].title === null || question.answers[1].title === null)) {
          errors.push('Add at least two answers per question');
        }
        
        if (question.answers.length < 2 && !errors.includes('Add at least two answers per question')) {
          errors.push('Add at least two answers per question');
        } else {
          let correctAnswers = 0;

          question.answers.forEach(answer => {
            if (answer.is_correct) {
              correctAnswers++;
            }

            if (answer.title === '' && !errors.includes('Answers must have non empty title')) {
              errors.push('Answers must have non empty title');
            }
          });

          if (correctAnswers > 1) {
            errors.push('Only one correct answer per question is allowed');
          }
        }
      });
    }

    if (errors.length === 0) {
      this.setState({
        isFormValid: true,
        errors: []
      });
    } else {
      this.form.childNodes[1].scrollTo(0, 0);
      this.setState({
        errors: errors
      });
    }
  }

  editState(isEdit) {
    this.setState({
      isEdit: isEdit
    });
  }

  async deleteQuiz(id) {
    await this.props.deleteQuiz(id);
    this.closeModal();
    history.push('/trivia-quizz');
  }

  toggleQuiz(id, toggle) {
    this.props.toggleQuiz(id, toggle);
  }

  showModal(quiz) {
    this.setState({
      modalIsOpen: true,
      quiz: quiz
    });
  }

  closeModal() {
    this.setState({
      quiz: {},
      modalIsOpen: false
    });
  }

  resetErrors() {
    this.setState({
      errors: []
    });
  }
  
  render() {
    let quizzes;

    if (this.props.quizzes && this.props.quizzes.length > 0) {
      quizzes = this.props.quizzes.map((quiz, i) => {
        return (
          <NavLink to={this.props.match.url + "/" + quiz.id} key={i} styleName="content-quizzes-item item" activeClassName={this.props.styles['active']}>
            <span onClick={() => this.showModal(quiz)}>
              <img src={bin} data-ref="svg" alt="Delete Quiz" />
            </span>
            <span>{quiz.title}</span>
            <div styleName="content-quizzes-switch">
              <Switch
                onChange={() => this.toggleQuiz(quiz.id, !quiz.is_enabled)}
                checked={quiz.is_enabled}
                onColor="#c90d0f"
                uncheckedIcon={false}
                checkedIcon={false}
              />
            </div>
          </NavLink>
        );
      });
    }

    return (
      <div ref={ref => this.form = ref} styleName="container">
        <div styleName="content-quizzes">
          <div styleName="content-quizzes-item">
            Quizzes
          </div>
          {quizzes}
          <div styleName="content-quizzes-item">
            <NavLink to={this.props.match.url + "/new"}>
              New quiz
            </NavLink>
          </div>
        </div>
        <NavSwitch>
          <Route exact path={this.props.match.url + "/new"} render={({ match }) => (
            <NewQuiz match={match} editState={this.editState} onSubmit={this.handleSubmit} resetErrors={this.resetErrors} errors={this.state.errors} />
          )} />
          <Route path={this.props.match.url + "/:id"} render={({ match }) => (
            <ReadQuiz match={match} editState={this.editState} onSubmit={this.handleSubmit} quizzes={this.props.quizzes} resetErrors={this.resetErrors} errors={this.state.errors} />
          )} />
        </NavSwitch>
        <FormModal
            formularValue={{
              ...this.state.formular,
              layoutButton: "Delete",
              closeLibelle: "Cancel"
            }}
            formValid={true}
            handleSubmit={() => this.deleteQuiz(this.state.quiz.id)}
            modalIsOpen={this.state.modalIsOpen}
            closeModal={this.closeModal}
            title={"Delete a Quiz"}
        />
      </div>
    );
  }
}

const mapStateToProps = ({ quizzes }) => ({
  quizzes: quizzes.quizzList,
  request_info: quizzes.request_info
});

const mapDispatchToProps = dispatch => ({
  initQuizzes() {
    dispatch(action.fetchQuizzes());
  },
  async createQuiz(quiz) {
    await dispatch(action.createQuiz(quiz));
    dispatch(action.fetchQuizzes());
  },
  async updateQuiz(id, quiz) {
    await dispatch(action.updateQuiz(id, quiz));
    dispatch(action.fetchQuizzes());
  },
  async toggleQuiz(id, toggle) {
    await dispatch(action.toggleQuiz(id, toggle));
    dispatch(action.fetchQuizzes());
  },
  async deleteQuiz(id) {
    await dispatch(action.deleteQuiz(id));
    dispatch(action.fetchQuizzes());
  }
});

const ComponentCSS = CSSModules(TriviaQuizz, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default connect(mapStateToProps, mapDispatchToProps)(ComponentCSS);
