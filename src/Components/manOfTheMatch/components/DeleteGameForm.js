import React from 'react';
import { reduxForm } from 'redux-form';
import CSSModules from 'react-css-modules';
import ActionButton from '../../common/actionbutton/ActionButton';

import styles from './DeleteGameForm.css';

let GameForm = props => {
  const { handleSubmit, onHide } = props;

  return (
    <form styleName="delete-game-form" onSubmit={handleSubmit}>
      <div styleName="buttons">
        <ActionButton
          title="Delete"
        />
        <ActionButton title="Cancel" action={onHide} name="buttonCancel" />
      </div>
    </form>
  );
};

GameForm = CSSModules(GameForm, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default reduxForm({
  form: 'deleteGameForm',
  enableReinitialize: true,
})(GameForm);
