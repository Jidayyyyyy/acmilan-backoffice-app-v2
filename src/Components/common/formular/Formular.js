/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { Form, Input, Label, FormText } from 'reactstrap';
import { InputMoment } from 'react-input-moment';
import classNames from 'classnames';
import Switch from "react-switch";
import moment from 'moment-timezone';

import CSSModules from 'react-css-modules';

import cloud_icon from './img/cloud_icon.svg';
import delete_icon from './img/delete_icon.svg';
import calendar from './img/calendar.svg';

import ErrorForm from '../error/Error';
import ActionButton from '../actionbutton/ActionButton';
import styles from './Formular.css';

class Formular extends Component {
  constructor(props) {
    super(props)
    this.state = {
      inputValues: props.formularValue.inputs,
      pushForm: false,
      uploadedFile: '',
      isCheckboxListDisabled: false,
      start_date: moment(),
      end_date: moment(),
      start_dateCalendar: false,
      end_dateCalendar: false,
      list_active: false
    };
    this.updateInputValue = this.updateInputValue.bind(this);
    this.getInputFromName = this.getInputFromName.bind(this);
    this.readURL = this.readURL.bind(this);
    this.removeUpload = this.removeUpload.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.toggle = this.toggle.bind(this);
    this.renderForm = this.renderForm.bind(this);
    this.displayList = this.displayList.bind(this);
  }

  componentDidMount() {
    if (this.props.element) {
      let inputValue = [];
      this.props.formularValue.inputs.forEach((item, i) => {
        inputValue.push({
          ...item,
          value: this.props.element[item.name]
        });
        if (item.type === 'file') {
          this.setState({
            uploadedFile: inputValue[i].value
          });
        } else if (item.type === 'datetime-local') {
          if(inputValue[i].value){
            this.setState({
              [item.name]: moment(inputValue[i].value)
            });
          }
        }
      });
      this.setState({
        inputValues: inputValue
      });
    }
  }

  componentDidUpdate(prevProps) {
    let inputValue = [];
    if (this.props.element && this.props.element !== prevProps.element) {
      this.props.formularValue.inputs.forEach((item, i) => {
        inputValue.push({
          ...item,
          value: this.props.element[item.name]
        });
        if (item.type === 'file') {
          this.setState({
            uploadedFile: inputValue[i].value
          });
        } else if (item.type === 'datetime-local') {
          if(inputValue[i].value){
            this.setState({
              [item.name]: moment(inputValue[i].value)
            });
          }
        }
      });
      this.setState({
        inputValues: inputValue
      });
    }
  }

  toggle(capacity, name) {
    if (capacity) {
      let { inputValues } = this.state;
      const position = this.getInputFromName(name);
      let inputValue = inputValues[position];
      inputValue.value = capacity;
      inputValues[position] = inputValue;
      this.setState({
        inputValues: inputValues
      });
    } else {
      this.setState(prevState => ({
        dropdownOpen: !prevState.dropdownOpen
      }));
    }
  }

  getInputFromName(name) {
    let position = null;
    this.state.inputValues.forEach((item, i) => {
      if (item.type === 'checkbox' || item.type === 'list-checkbox' || item.type === 'radio' || item.type === 'range' || (item.type === 'text' && item.options)) {
        item.options.forEach(option => {
          if (name === 'timezone' && option.option && option.option.name === name) {
            position = i;
          } else {
            if (option.name === name || (item.type === 'range' && (name.includes('start') || name.includes('end')))) {
              position = i;
            }
          }
        });
      } else {
        if (item.name === name) {
          position = i;
        }
      }
    });
    return position;
  }

  updateInputValue(e) {
    let { inputValues } = this.state;
    const position = this.getInputFromName(e.target.name);
    let inputValue = inputValues[position];

    if (e.target.type === 'checkbox' && e.target.checked && !inputValue.value) {
      inputValue.value = [];
      inputValue.value.push(e.target.value);
    } else if (e.target.type === 'checkbox' && e.target.checked && inputValue.value && inputValue.value.constructor === Array) {
      inputValue.value.push(e.target.value);
    } else if (e.target.type === 'checkbox' && !e.target.checked && inputValue.value && inputValue.value.constructor === Array) {
      const index = inputValue.value.indexOf(e.target.value);
      inputValue.value.splice(index, 1);
    } else if (e.target.type === 'radio' && e.target.checked && e.target.value === 'specific_time') {
      inputValue.value = inputValue.options[1].option.value;
    } else if (e.target.name === 'timezone') {
      inputValue.options[1].option.value = e.target.value;
      inputValue.value = e.target.value;
    } else if (e.target.name && e.target.name.includes('start')) {
      inputValue.value = { ...inputValue.value, start: e.target.value };
    } else if (e.target.name && e.target.name.includes('end')) {
      inputValue.value = { ...inputValue.value, end: e.target.value };
    } else {
      inputValue.value = e.target.value || e.target.result || '';
    }

    inputValues[position] = inputValue;
    this.setState({
      inputValues: inputValues
    }, () => {
      if(this.props.updateField)
        this.props.updateField(this.state.inputValues);
      if(this.props.validateField)
        this.props.validateField(this.state.inputValues);
    });
  }

  readURL(e) {
    e.persist();
    const input = e.target;

    if (input.files && input.files[0]) {
      let reader = new FileReader();

      reader.onload = ev => {
        const ext = ev.target.result.split(';')[0].split('/')[1];
        if (ext === 'png' || ext === 'jpg' || ext === 'jpeg') {
          ev.target.name = e.target.name;

          this.updateInputValue(ev);
          this.setState({
            uploadedFile: reader.result
          });
        }
      };
      reader.readAsDataURL(input.files[0]);
    } else {
      this.removeUpload();
    }
  }

  removeUpload(e) {
    this.setState({
      uploadedFile: ''
    });

    this.updateInputValue(e);
  }

  async handleSubmit(e) {
    e.preventDefault();
    await this.props.handleSubmit(this.state.inputValues);

    if (this.props.formularValue.isForm === 'chat') {
      let input = this.state.inputValues;
      input[0].value = '';
      this.setState({
        inputValues: input
      });
    }
  }

  displayCalendar(e, name) {
    e.preventDefault();
    if (this.state[`${name}Calendar`] && (e.target.id === name || e.target.alt === 'Calendar')) {
      this.setState({
        start_dateCalendar: false,
        end_dateCalendar: false
      });
    } else {
      if (name.includes('start')) {
        this.setState({
          start_dateCalendar: true,
          end_dateCalendar: false
        });
      } else if (name.includes('end')) {
        this.setState({
          end_dateCalendar: true,
          start_dateCalendar: false
        });
      }
    }
  }

  async setValues(value, name) {
    await this.setState({
      [name]: value
    });
    let { inputValues } = this.state;
    const position = this.getInputFromName(name);
    let inputValue = inputValues[position];
    inputValue.value = value;
    inputValues[position] = inputValue;
    this.setState({
      inputValues: inputValues
    }, () => {
      if(this.props.updateField)
        this.props.updateField(this.state.inputValues);
      if(this.props.validateField)
        this.props.validateField(this.state.inputValues);
    });
  }

  getCalendar(name) {
    if (this.state[`${name}Calendar`]) {
      return (
        <div styleName="form-calendar">
          <InputMoment
            moment={this.state[name]}
            onChange={(value) => this.setValues(value, name)}
            locale="en"
          />
        </div>
      );
    }
    return null;
  }

  renderForm() {
    if (!this.state.pushForm) {
      let inputValue = this.state.inputValues;
      this.props.formularValue.extra_inputs.forEach(item => {
        inputValue.push({
          ...item,
          value: ''
        });
      });
      this.setState({
        inputValues: inputValue,
        pushForm: true
      });
    } else {
      this.setState({
        inputValues: this.state.inputValues.splice(0, 7),
        pushForm: false
      })
    }
  }

  displayList() {
    if (this.state.list_active) {
      this.setState({ list_active: false });
    } else {
      this.setState({ list_active: true });
    }
  }

  handleCheckboxListChange = (e) => {
    const isChecked = e.target.checked;
    const position = this.getInputFromName('checkbox-list-limit');
    const values = this.state.inputValues[position].value;

    if (!isChecked) {
      if (values && values.length === 4) {
        this.setState({ isCheckboxListDisabled: false });
      }
    } else {
      if (values && values.length === 3) {
        this.setState({ isCheckboxListDisabled: true })
      }
    }
    this.updateInputValue(e);
  }

  renderInput(item) {
    switch (item.type) {
      case "boolean":
        return (
          <Switch
            onChange={this.renderForm}
            checked={this.state.pushForm}
            id="normal-switch"
            onColor="#c90d0f"
            uncheckedIcon={false}
            checkedIcon={false}
          />
        );
      case "checkbox-list-limit":
        const position = this.getInputFromName('checkbox-list-limit');
        const values = this.state.inputValues[position].value;

        return (  <React.Fragment>
            <Label>Players ({(values && values.length) || 0}/{item.countLimit}):</Label>
            <div styleName="checkbox-list-limit-container">
            {
              item.options.map(player => {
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
      case "results-info":
        const { players } = this.props.element;

        return players && players.map(player => (<div styleName="player-bar" key={player.provider_id}>
            <p><span styleName="player-name">{player.name}</span> <span styleName="bar-data">{Math.floor(parseFloat(player.percentage))}% - {player.votes.toLocaleString("de-DE")} votes</span></p>
            <progress styleName="progress-bar" value={Math.floor(parseFloat(player.percentage))} max="100"></progress>
          </div>))
      case "file":
        const name = this.state.inputValues[2].name === 'picto' ? "picto" : this.state.inputValues[2].name === 'picture_url' ? "picture_url" : "image";

        return (
          <div>
            { !item.value || !this.state.uploadedFile
              ?
              <div styleName="image-upload-wrap">
                <Input styleName="file-upload-input" type={item.type} name={item.name} onChange={e => this.readURL(e)} accept="image/*" />
                <div styleName="drag-text">
                  <FormText color="muted">
                    <img src={cloud_icon} alt="Upload" />
                    <div>*.png / *.jpg / *.jpeg</div>
                    <div>Drag and Drop your file into the box</div>
                    <div>Or <span>upload a file</span> from your folders</div>
                  </FormText>
                </div>
              </div>
              :
              <div styleName="file-upload-content">
                <img styleName="file-remove-image" name={name} src={delete_icon} onClick={e => this.removeUpload(e)} alt="Remove" />
                <img styleName="file-upload-image" src={this.state.uploadedFile} alt="Uploaded" />
              </div>
            }
          </div>
        );
      case "datetime-local":
        const fullDate = this.state[item.name] ? moment(this.state[item.name]).format("MM/DD/YY - HH:mm") : moment().format("MM/DD/YY - HH:mm");

        return (
          <div styleName="form-date" id={item.name} onClick={e => this.displayCalendar(e, item.name)}>
            {this.isImage && <img src={calendar} alt="Calendar" />}
            {fullDate}
            {this.getCalendar(item.name)}
          </div>
        );
      case "select":
        let disabledPushSelect;
        if (item.name === 'push_landing') {
          disabledPushSelect = this.state.inputValues[this.state.inputValues.map(input => input.name).indexOf('push_weblink')].value ? true : false;
        }
        const loadItem = item.name === 'stop_id' ?
          item.options.filter(option => option.stop_id === item.value)[0] :
          item.options.filter(option => option.id === item.value)[0];

        return (
          <Input
            name={item.name}
            type={item.type}
            value={loadItem ? loadItem.id : item.value || item.options[0].id}
            onChange={this.updateInputValue}
            disabled={(item.name === 'push_landing' && disabledPushSelect) || item.isEdit}
          >
          { item.options && item.options.length > 0 ?
            item.options.map((option, i) => {
              return (
                <option key={i} value={option.id}>{option.name}{i > 0 && item.name === 'stop_id' && ` | ID: ${option.id}`}</option>
              );
            })
            :
            ''
          }
          </Input>
        );
      case "checkbox":
        const checkboxes = item.options.map((checkbox, i) => {
          if (checkbox.option) {
            checkbox.option.value = checkbox.option.value || moment(new Date(), "X").format("YYYY-MM-DDTHH:mm");
          }

          return (
            <div key={i} styleName="checkbox-item">
              <Input
                name={checkbox.name}
                value={checkbox.value}
                type="checkbox"
                onChange={this.updateInputValue}
              />
              <Label>{checkbox.label}</Label>
              { checkbox.option ?
                <div styleName="checkbox-item-option">
                  <Input
                    name={checkbox.option.name}
                    value={checkbox.option.value}
                    type={checkbox.option.type}
                    onChange={this.updateInputValue}
                  />
                  <Label>{checkbox.option.label}</Label>
                </div>
                :
                ''
              }
            </div>
          );
        });

        return (
          <div styleName="checkbox-container">
            {checkboxes}
          </div>
        );
      case "radio":
        const radios = item.options.map((radio, i) => {
          if (radio.option && radio.option.type === 'datetime-local') {
            radio.option.value = radio.option.value || moment(new Date(), "X").format("YYYY-MM-DDTHH:mm");
          }

          return (
            <div key={i} styleName="radio-item">
              <Input
                name={radio.name}
                value={radio.value}
                type="radio"
                onChange={this.updateInputValue}
              />
              <Label>{radio.label}</Label>
              { radio.option ?
                <div styleName="radio-item-option">
                  <Input
                    name={radio.option.name}
                    value={radio.option.value}
                    type={radio.option.type}
                    onChange={this.updateInputValue}
                  />
                  <Label>{radio.option.label}</Label>
                </div>
                :
                ''
              }
            </div>
          );
        });

        return (
          <div styleName="radio-container">
            {radios}
          </div>
        );
      case "range":
        return (
          <div styleName="range-container">
            <Input
              name={item.options[0].name}
              type="text"
              onChange={this.updateInputValue}
            />
            to
            <Input
              name={item.options[1].name}
              type="text"
              onChange={this.updateInputValue}
            />
          </div>
        );
      case "number":
        return (
          <div styleName="number-container">
            <Input
              name={item.name}
              type="text"
              onChange={this.updateInputValue}
            />
            <span>Days</span>
          </div>
        );
      case "list-checkbox":
        const list_checkbox = item.options.map((team, i) => {
          return (
            <div key={i} styleName="checkbox-list-item">
              <Input
                name={team.name}
                value={team.id}
                type="checkbox"
                onChange={this.updateInputValue}
              />
              <Label>{team.name}</Label>
            </div>
          );
        });

        return (
          <div styleName={classNames({
            "checkbox-list-container": true,
            "active": this.state.list_active
          })}>
            {list_checkbox}
            <div styleName={classNames({
              "checkbox-list-arrow": true,
              "active": this.state.list_active
            })} onClick={this.displayList}>&#9002;</div>
          </div>
        );
      default:
        let disabledPushText;
        if (item.name === 'push_weblink') {
          disabledPushText = this.state.inputValues[this.state.inputValues.map(input => input.name).indexOf('push_landing')].value ? true : false;
        }

        return (
          <Input
            name={item.name}
            placeholder={item.placeholder || item.label}
            type={item.type}
            value={item.value || ''}
            onChange={this.updateInputValue}
            disabled={item.name === 'push_weblink' && disabledPushText}
          />
        );
    }
  }

  renderInputs() {
    return (
      this.state.inputValues && this.state.inputValues.length > 0 ?
      this.state.inputValues.map((item,i) => {
          const inputClassName = classNames({
            'form-fields': true,
            [`input-${this.props.formularValue.isForm}`] : this.props.formularValue.isForm,
            'small': item.isSmall,
            'small-medium': item.isSmallMedium,
            'medium': item.isMedium,
            'large': item.isLarge,
            'extra-large': item.isExtraLarge
          });

          return (
            <div key={i} styleName={inputClassName}>
              { this.props.formularValue.showLibelle && item.label ?
                <Label>{item.label}{item.isMandatory ? ' * ' : ''}{!item.label.replace(/\s/g, '').length ? <br /> : ':'}</Label>
                :
                <span />
              }
              {this.renderInput(item)}
            </div>
          );
        })
        :
        null
    );
  }

  render() {
    const formClassName = classNames({
      'form-container': true,
      [`form-${this.props.formularValue.isForm}`] : this.props.formularValue.isForm
    });
    const buttonClassName = classNames({
      'form-submit': true,
      [`buttons-${this.props.formularValue.isForm}`] : this.props.formularValue.isForm
    });
    const { infoModal } = this.props.formularValue;
    return (
      <Form onSubmit={e => this.handleSubmit(e)} styleName={formClassName}>
        {this.renderInputs()}
        {!infoModal && (<div styleName={buttonClassName}>
          <ActionButton
            title={this.props.formularValue.layoutButton || "Publish"}
            disabled={!this.props.formValid}
            name={(this.props.formularValue.isForm === 'login') && "white-button"}
          />
          { this.props.closeModal
            ?
            <ActionButton title={this.props.formularValue.closeLibelle || "Cancel"} action={this.props.closeModal} name="buttonCancel" />
            :
            null
          }
        </div>)}
        <ErrorForm />
      </Form>
    );
  }
}

export default CSSModules(Formular, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });
