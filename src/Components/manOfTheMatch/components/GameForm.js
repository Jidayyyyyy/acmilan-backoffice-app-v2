import React from 'react';
import { connect } from 'react-redux'
import { reduxForm, Field } from 'redux-form';
import CSSModules from 'react-css-modules';
import { action as motmAction } from '../../../Actions/manOfTheMatchActions';

import Selection from './inputs/Selection';
import DatePicker from './inputs/DatePicker';
import CheckboxList from './inputs/CheckboxList';
import ActionButton from '../../common/actionbutton/ActionButton';

import styles from './GameForm.css';

let GameForm = props => {
  const { handleSubmit, matches, lineup, initLineup, onHide, invalid } = props;

  return (
    <form styleName="game-form" onSubmit={handleSubmit}>
      <div styleName="select-match">
        <Field name="matchid" component={Selection} options={matches} onChange={(e, value) => initLineup(value)} label="Match:" required/>
      </div>
      <div styleName="dates">
        <div>
          <Field name="startDate" component={DatePicker} label="Start:" required/>
        </div>
        <div>
          <Field name="endDate" component={DatePicker} label="End:" required/>
        </div>
      </div>
      <div styleName="players">
        <Field name="players" component={CheckboxList} label="Players " limit={4} options={lineup} />
      </div>
      <div styleName="buttons">
        <ActionButton
          title="Publish"
          disabled={invalid}
        />
        <ActionButton title="Cancel" action={onHide} name="buttonCancel" />
      </div>
      <div>
      </div>
    </form>
  );
};

GameForm = CSSModules(GameForm, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

GameForm = reduxForm({
  form: 'gameForm',
  enableReinitialize: true,
})(GameForm);

const mapStateToProps = ({ motm: { matches, lineup, motm } }) => ({
  matches,
  lineup,
  initialValues: {
    matchid: motm && motm.matchid,
    startDate: motm && motm.start_date,
    endDate: motm && motm.end_date,
    players: motm && motm.players.map(player => player.providerid),
  }
});

const mapDispatchToProps = dispatch => ({
  async initLineup(match_id) {
    await dispatch(motmAction.getPlayers(match_id));
  },
  async createVoting(value) {
    await dispatch(motmAction.createVoting(value));
    dispatch(motmAction.getVotings());
  },
  async updateVoting(values) {
    await dispatch(motmAction.updateVoting(values));
    dispatch(motmAction.getVotings());
  }
});

export default connect(mapStateToProps, mapDispatchToProps)(GameForm);