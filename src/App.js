import React, { Component } from 'react';

import Layout from './Components/layout/Layout.js';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      store: this.props.store
    };
  }

  render() {
    return (
      <div className="App">
        <Layout />
      </div>
    );
  }
}

export default App;