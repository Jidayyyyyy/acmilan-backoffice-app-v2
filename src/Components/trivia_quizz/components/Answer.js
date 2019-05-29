/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Field, reduxForm } from 'redux-form';
import SVGInjector from "svg-injector";

import CSSModules from 'react-css-modules';

import bin from '../img/bin.svg';

import styles from '../TriviaQuizz.css';

class Answer extends Component {
  componentDidMount() {
    const SVGsToInject = document.querySelectorAll('[data-ref]');
    SVGInjector(SVGsToInject);
  }

  render() {
    return (
      <div styleName="form-content-answer">
        <label htmlFor="answerName">Answer {this.props.number}</label>
        <Field name={`${this.props.type}_${this.props.number}_${this.props.qNumber}_answerIsCorrect`} component="input" type="checkbox" />
        <Field name={`${this.props.type}_${this.props.number}_${this.props.qNumber}_answerName`} component="input" type="text" placeholder="Answer Title *" />
        <Field styleName="field-url" name={`${this.props.type}_${this.props.number}_${this.props.qNumber}_answerUrl`} component="input" type="text" placeholder="Url" />
        <span onClick={e => this.props.removeAnswer(e, this.props.number)}>
          <img src={bin} data-ref="svg" alt="Delete Answer" />
        </span>
      </div>
    );
  }
}

const ComponentCSS = CSSModules(Answer, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

Answer = reduxForm({
  form: 'trivia',
  destroyOnUnmount: false
})(ComponentCSS);

export default connect(null, null)(Answer);
