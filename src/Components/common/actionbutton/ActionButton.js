/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { Button } from 'reactstrap';
import classNames from 'classnames';
import SVGInjector from "svg-injector";

import CSSModules from 'react-css-modules';

import editIcon from './img/edit.svg';
import deleteIcon from './img/delete.svg';
import resultIcon from './img/result.svg';

import styles from './ActionButton.css';

class ActionButton extends Component {
  componentDidMount() {
    const SVGsToInject = document.querySelectorAll('[data-ref]');
    SVGInjector(SVGsToInject);
  }

  render() {
    let image = this.props.image || '';
    switch (this.props.title) {
      case 'Edit':
        image = editIcon;
        break;
      case 'Delete':
        image = deleteIcon;
        break;
      case 'Results':
        image = resultIcon;
        break;
      default:
        break;
    };
    return (
      <div styleName={classNames({
        "container": true,
        "large": !this.props.small,
        "small": this.props.small
      })}>
        { this.props.small
          ?
          <Button styleName={this.props.name}
            onClick={this.props.action}>
            {this.props.title}
            <img data-ref='svg' src={image} alt={this.props.title} />
          </Button>
          :
          <Button styleName={this.props.name} disabled={this.props.disabled} onClick={this.props.action}>
          {this.props.title}
          {this.props.image ? <img data-ref='svg' src={image} alt={this.props.title} /> : null}
          </Button>
        }
      </div>
    );
  }
}

export default CSSModules(ActionButton, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });