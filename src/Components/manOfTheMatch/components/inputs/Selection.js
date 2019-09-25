import React from 'react';

class Selection extends React.Component {
  componentDidMount() {
    const { input: { onChange }, options } = this.props;
    if (options && options[0]) {
      onChange(this.props.meta.initial || options[0].id);
    }
  }

  render() {
    const { input, options, label } = this.props;
    return (
      <React.Fragment>
        <label>{label}</label>
        <select {...input}>
          {
            options.map(({ id, name }) => (<option value={id} key={id}>{name}</option>))
          }
        </select>
      </React.Fragment>
    );
  }
}

export default Selection;