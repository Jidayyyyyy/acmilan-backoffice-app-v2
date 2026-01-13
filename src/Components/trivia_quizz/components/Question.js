/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Field, reduxForm } from 'redux-form';

import SVGInjector from "svg-injector";
import classNames from 'classnames';

import CSSModules from 'react-css-modules';

import Answer from './Answer';

import bin from '../img/bin.svg';

import styles from '../TriviaQuizz.css';

class Question extends Component {
  constructor(props) {
    super(props);
    this.state = {
      number: 0,
      answers: [],
      active: false
    };
    this.addAnswer = this.addAnswer.bind(this);
    this.removeAnswer = this.removeAnswer.bind(this);
    this.displayQuestion = this.displayQuestion.bind(this);
  }

  componentDidMount() {
    const SVGsToInject = document.querySelectorAll('[data-ref]');
    SVGInjector(SVGsToInject);
    if (this.props.onRef) {
      this.props.onRef(this);
    }
  }

  componentWillUnmount() {
    if (this.props.onRef) {
      this.props.onRef(undefined);
    }
  }

  addAnswer() {
    let answers = this.state.answers;

    if (this.state.number < 4) {
      answers.push(
        <Answer key={this.state.number + 1} type={this.props.type} number={this.state.number + 1} qNumber={this.props.number} removeAnswer={this.removeAnswer} />
      );
  
      this.setState(prevState => ({
        number: prevState.number + 1,
        answers: answers
      }));
    }
  }

  removeAnswer(e, number) {
    this.props.change(e.currentTarget.parentElement.childNodes[2].name, null);
    let answers = this.state.answers;

    answers = answers.filter(item => parseInt(item.key, 10) !== number);
    
    this.setState(prevState => ({
      number: prevState.number - 1,
      answers: answers
    }));
  }

  displayQuestion() {
    if (this.state.active) {
      this.setState({ active: false });
    } else {
      this.setState({ active: true });
    }
  }

  render() {
    return (
      <div styleName="form-content-question">
        <label styleName={classNames({
            "form-content-question-title": true,
            "active": this.state.active
          })} htmlFor={`${this.props.type}Question_${this.props.number}`} onClick={this.displayQuestion}>
          Question {this.props.number}
          <span onClick={e => this.props.removeQuestion(e, this.props.type, this.props.number)}>
            <img src={bin} data-ref="svg" alt="Delete Answer" />
          </span>
          <div styleName={classNames({
            "question-title-icon": true,
            "active": this.state.active
          })}>&#9002;</div>
        </label>
        <div styleName={classNames({
            "question-content": true,
            "active": this.state.active
          })}>
          <Field name={`${this.props.type}Question_${this.props.number}`} component="input" type="text" placeholder="Question Title *" />
          <label styleName="answers-label">Answers</label>
          <span>Don&apos;t forget to select the correct answer</span>
          <div>
            {this.state.answers}
          </div>
          { this.state.number < 4
            ?
            <div styleName="form-content-new-answer" onClick={this.addAnswer}>Add a new answer</div>
            :
            ''
          }
        </div>
      </div>
    );
  }
}

const ComponentCSS = CSSModules(Question, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

Question = reduxForm({
  form: 'trivia',
  destroyOnUnmount: false
})(ComponentCSS);

export default connect(null, null)(Question);
