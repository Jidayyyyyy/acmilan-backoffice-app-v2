import React, { Component } from 'react';

import CSSModules from 'react-css-modules';

import styles from './NoMatch.css';

class NoMatch extends Component {
  render() {
    return (
      <div>
        Page not found.
      </div>
    );
  }
}

export default CSSModules(NoMatch, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });