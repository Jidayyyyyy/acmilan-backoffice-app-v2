/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Field, reduxForm } from 'redux-form';

import CSSModules from 'react-css-modules';

import Question from './Question';

import styles from '../TriviaQuizz.css';

class NewQuiz extends Component {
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
  }

  addQuestion(type) {
    let questions = this.state[`${type}Questions`];

    if (this.state[`${type}Questions`].length < 50) {
      questions.push(
        <Question key={this.state[`${type}Questions`].length + 1} type={type} number={this.state[`${type}Questions`].length + 1} removeQuestion={this.removeQuestion} />
      );
  
      this.setState(prevState => ({
        [`${type}Number`]: prevState[`${type}Number`] + 1,
        [`${type}Questions`]: questions
      }));
    }
  }

  removeQuestion(e, type, number) {
    e.preventDefault();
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
        <form onSubmit={async e => { e.preventDefault(); await this.props.editState(false); this.props.handleSubmit(); }}>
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

const ComponentCSS = CSSModules(NewQuiz, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

NewQuiz = reduxForm({
  form: 'trivia'
})(ComponentCSS);

export default connect(null, null)(NewQuiz);
