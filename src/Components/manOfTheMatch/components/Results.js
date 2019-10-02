import React from 'react';
import { connect } from 'react-redux'
import CSSModules from 'react-css-modules';

import styles from './Results.css';

let Results = props => {
  const { players } = props.motm;

  return (<div styleName="results-container"><div>
    {
    players && players.map(player => (
    <div styleName="player-bar" key={player.provider_id}>
      <p><span styleName="player-name">{player.name}</span> <span styleName="bar-data">{Math.floor(parseFloat(player.percentage))}% - {player.votes.toLocaleString("de-DE")} votes</span></p>
      <progress styleName="progress-bar" value={Math.floor(parseFloat(player.percentage))} max="100"></progress>
    </div>))
    }
    </div></div>)
};

const mapStateToProps = ({ motm: {  motm } }) => ({
	motm,
});

const ComponentCSS = CSSModules(Results, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default connect(mapStateToProps)(ComponentCSS);
