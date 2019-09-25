import React from 'react';
import CSSModules from 'react-css-modules';

import styles from '../GameForm.css';

class Selection extends React.Component {
  state = {
    values: [],
    isCheckboxListDisabled: false,
  }

  componentDidMount() {
    const { input: { onChange } } = this.props;
    const { initial } = this.props.meta;
    console.log(this.props.meta.initial);
    if (initial && initial.length) {
      onChange(initial);
      this.setState({ values: [ ...initial ] })
    } else {
    onChange(this.state.values);
    }
  }

  handleCheckboxListChange = async (e) => {
    const { checked, value } = e.target;
    const { limit, input: { onChange } } = this.props;
    const { values } = this.state;
    if (!checked) {
      if (values && values.length === limit) {
        this.setState({ isCheckboxListDisabled: false });
      }
      await this.setState({ values: values.filter(item => item !== value) });
    } else {
      if (values && values.length === (limit - 1)) {
        this.setState({ isCheckboxListDisabled: true })
      }
      await this.setState({ values: [ ...values, value] });
    }
    onChange(this.state.values);
  }

  render() {
    const { options, label, limit } = this.props;
    const { values } = this.state;

    return (
    <React.Fragment>
      <label>{label}{'(' + values.length + '/' + limit + '):'}</label>
      <div styleName="checkbox-list-limit-container">
      {
        options && options.map(player => {
          const { id } = player;
          return (<div key={id} styleName="checkbox-list-limit-line">
            <label>
              {player.name}
              <input 
                type='checkbox'
                name='checkbox-list-limit'
                value={id}
                checked={(values && values.includes(id)) || false}
                onChange={this.handleCheckboxListChange}
                disabled={this.state.isCheckboxListDisabled && values && !values.includes(id)}
              />
              <span styleName="checkmark"></span>
            </label>
          </div>)
        })
      }
      </div>
    </React.Fragment>)
  }
}

export default CSSModules(Selection, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });