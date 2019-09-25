import React from 'react';
import Datetime from 'react-datetime';
import moment from 'moment';

class DatePicker extends React.Component {
  state = {
    date: (this.props.meta.initial && moment(this.props.meta.initial) ) || new Date(),
  };

  componentDidMount() {
    const { input: { onChange } } = this.props;
    onChange(this.state.date);
  }
  
  updateSendAt(date) {
    console.log(date);
    const { input: { onChange } } = this.props;
    onChange(date);
    this.setState({
      date: moment(date)
    });
  }

  render() {
    return (
      <React.Fragment>
        <label>{this.props.label}</label>
        <Datetime value={this.state.date} onChange={date => this.updateSendAt(date)} inputProps={{readOnly: true}} dateFormat="MM/DD/YY -" timeFormat="HH:mm"/>
      </React.Fragment>
    );
  }
}

export default DatePicker;
