import React from 'react';
import moment from 'moment';

class Selection extends React.Component {
  componentDidMount() {
    const { input: { onChange }, options } = this.props;

    let closest = 0;
    const currentDate = moment();

    options && options.forEach((option, index) => {
      const optionDate = moment(option.date);
      const closestDate = moment(options[closest].date);
      console.log(closestDate);
      if (optionDate.isSameOrAfter(currentDate) && (closestDate.isBefore(currentDate) || optionDate.isBefore(closestDate))) {
        closest = index;
      }
   });

    if (options && options[closest]) {
      onChange(this.props.meta.initial || options[closest].id);
    }
  }

  render() {
    const { input, options, label } = this.props;
    return (
      <React.Fragment>
        <label>{label}</label>
        <select {...input}>
          {
            options.map(({ id, name, date }) => (<option value={id} key={id}>{name + `\xa0\xa0\xa0\xa0\xa0\xa0` + moment(date).format('MM/DD/YY')}</option>))
          }
        </select>
      </React.Fragment>
    );
  }
}

export default Selection;