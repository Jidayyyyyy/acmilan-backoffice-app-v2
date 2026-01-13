/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Field, reduxForm } from 'redux-form';
import history from '../../../history';

import CSSModules from 'react-css-modules';

import Question from './Question';
import ErrorForm from '../../common/error/Error';

import styles from '../TriviaQuizz.css';

class ReadQuiz extends Component {
  constructor(props) {
    super(props);
    this.state = {
      adultNumber: 0,
      adultQuestions: [],
      childNumber: 0,
      childQuestions: []
    };
    this.addQuestion = this.addQuestion.bind(this);
    this.removeQuestion = this.removeQuestion.bind(this);
  }

  componentDidMount() {
    this.props.resetErrors();
    if (this.props.quizzes) {
      this.setState({
        adultNumber: 0,
        adultQuestions: [],
        childNumber: 0,
        childQuestions: []
      });

      this.initializeForm();
    }
  }

  componentDidUpdate(prevProps) {
    if (prevProps.quizzes !== this.props.quizzes) {
      this.setState({
        adultNumber: 0,
        adultQuestions: [],
        childNumber: 0,
        childQuestions: []
      });
      
      this.initializeForm();
    } else if (prevProps.match.params.id !== this.props.match.params.id) {
      this.setState({
        adultNumber: 0,
        adultQuestions: [],
        childNumber: 0,
        childQuestions: []
      });

      this.initializeForm();
    }
  }

  initializeForm() {
    const quiz = this.props.quizzes[this.props.quizzes.map(quiz => { return quiz.id; }).indexOf(parseInt(this.props.match.params.id, 10))];
    let loadQuiz;

    if (quiz) {
      loadQuiz = {
        id: quiz.id,
        l_quiz_id: quiz.localizedQuizzes[0].id,
        quizName: quiz.title,
        BackgroundQuiz: quiz.picture_url
      };

      quiz.localizedQuizzes[0].questions.filter(question => question.type === 'adult').forEach(async (question, i) => {
        loadQuiz[`${question.type}Question_${i + 1}`] = await question.title;
        loadQuiz[`${question.type}Question_${i + 1}_id`] = await question.id;
        this.addQuestion(question.type);
        question.answers.forEach((answer, j) => {
          if (question.type === this.question.props.type && (i + 1) === this.question.props.number) {
            loadQuiz[`${question.type}_${j + 1}_${i + 1}_answerId`] = answer.id;
            loadQuiz[`${question.type}_${j + 1}_${i + 1}_answerName`] = answer.title;
            loadQuiz[`${question.type}_${j + 1}_${i + 1}_answerUrl`] = answer.picture_url;
            loadQuiz[`${question.type}_${j + 1}_${i + 1}_answerIsCorrect`] = answer.is_correct;
            if (question.answers.length > this.question.state.answers.length) {
              this.question.addAnswer();
            }
          }
        });
      });

      quiz.localizedQuizzes[0].questions.filter(question => question.type === 'child').forEach(async (question, i) => {
        loadQuiz[`${question.type}Question_${i + 1}`] = await question.title;
        loadQuiz[`${question.type}Question_${i + 1}_id`] = await question.id;
        this.addQuestion(question.type);
        question.answers.forEach((answer, j) => {
          if (question.type === this.question.props.type && (i + 1) === this.question.props.number) {
            loadQuiz[`${question.type}_${j + 1}_${i + 1}_answerId`] = answer.id;
            loadQuiz[`${question.type}_${j + 1}_${i + 1}_answerName`] = answer.title;
            loadQuiz[`${question.type}_${j + 1}_${i + 1}_answerUrl`] = answer.picture_url;
            loadQuiz[`${question.type}_${j + 1}_${i + 1}_answerIsCorrect`] = answer.is_correct;
            if (question.answers.length > this.question.state.answers.length) {
              this.question.addAnswer();
            }
          }
        });
      });

      this.props.initialize(loadQuiz);
    } else {
      history.push('/trivia-quizz');
    }
  }

  addQuestion(type) {
    let questions = this.state[`${type}Questions`];

    if (this.state[`${type}Questions`].length < 50) {
      questions.push(
        <Question key={this.state[`${type}Questions`].length + 1} type={type} number={this.state[`${type}Questions`].length + 1} removeQuestion={this.removeQuestion} onRef={ref => (this.question = ref)} />
      );
  
      this.setState(prevState => ({
        [`${type}Number`]: prevState[`${type}Number`] + 1,
        [`${type}Questions`]: questions
      }));
    }
  }

  removeQuestion(e, type, number) {
    this.props.change(e.currentTarget.parentElement.parentElement.childNodes[1].childNodes[0].name, null);
    let questions = this.state[`${type}Questions`];
    
    questions = questions.filter(item => parseInt(item.key, 10) !== number);
    
    this.setState(prevState => ({
      [`${type}Number`]: prevState[`${type}Number`] - 1,
      [`${type}Questions`]: questions
    }));
  }
  
  render() {
    const errors = this.props.errors.map((error, i) => {
      return (
        <li key={i} styleName="form-errors-item">
          - {error}
        </li>
      );
    });

    return (
      <div styleName="container-new">
        <ErrorForm />
        { this.props.errors.length > 0
          ?
          <div styleName="form-errors">
            The Quiz could not be created :
            <ul>
              {errors}
            </ul>
          </div>
          :
          ''
        }
        <form onSubmit={async e => { e.preventDefault(); await this.props.editState(true); this.props.handleSubmit(); }}>
          <div styleName="form-content">
            <div styleName="form-content-title">General</div>
            <div styleName="form-content-fields">
              <label htmlFor="quizName">Quiz&apos;s Name</label>
              <Field name="quizName" component="input" type="text" placeholder="Quiz&apos;s Name *" />
              <label htmlFor="BackgroundQuiz">Background</label>
              <Field styleName="field-url" name="BackgroundQuiz" component="input" type="text" placeholder="Url" />
            </div>
            <div styleName="form-content-title">Quiz</div>
            <div styleName="form-content-fields quiz-content">
              <div styleName="form-content-subtitle">Adult</div>
              <div>
                {this.state.adultQuestions}
              </div>
              { this.state.adultNumber < 50
                ?
                <div styleName="form-content-new-question" onClick={() => this.addQuestion('adult')}>Add a new question</div>
                :
                ''
              }
            </div>
            <div styleName="form-content-fields quiz-content">
              <div styleName="form-content-subtitle">Child</div>
              <div>
                {this.state.childQuestions}
              </div>
              { this.state.childNumber < 50
                ?
                <div styleName="form-content-new-question" onClick={() => this.addQuestion('child')}>Add a new question</div>
                :
                ''
              }
            </div>
            <div styleName="form-content-submit">
              <button type="submit">Publish</button>
            </div>
          </div>
        </form>
      </div>
    );
  }
}

const ComponentCSS = CSSModules(ReadQuiz, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

ReadQuiz = reduxForm({
  form: 'trivia',
  keepDirtyOnReinitialize: true
})(ComponentCSS);

export default connect(null, null)(ReadQuiz);
