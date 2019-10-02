import React, { Component } from 'react';
import ReactTable from "react-table";
import moment from 'moment-timezone';

import CSSModules from 'react-css-modules';

import ActionButton from '../../common/actionbutton/ActionButton';

import styles from './MotmTable.css';

class MotmTable extends Component {
    render() {
        const { data } = this.props;
        const columns = [{
          Header: 'Status',
          id: () => 'myProperty',
          minWidth: 30,
          Cell: row => (
              <strong>{row.original.status}</strong>
          )
        }, {
          Header: 'Match',
          minWidth: 70,
          Cell: row => (
              <strong>{row.original.matchName}</strong>
          )
        }, {
          Header: 'Beginning',
          minWidth: 50,
          Cell: row => (
              <span>{row.original.start_date && moment(row.original.start_date).format("MM/DD/YYYY - HH:mm")}</span>
          )
        }, {
          Header: 'End',
          minWidth: 50,
          Cell: row => (
              <span>{row.original.end_date && moment(row.original.end_date).format("MM/DD/YYYY - HH:mm")}</span>
          )
        }, {
          Header: 'Votes',
          minWidth: 30,
          Cell: row => (
              <span>{row.original.total_votes.toLocaleString("de-DE")}</span>
          )
        }, {
          Header: 'Players',
          minWidth: 60,
          Cell: row => (
              <div className="names">
              {row.original.players.length ? row.original.players.map(player => (
                  <span key={player.provider_id}>{player.name}</span>
              )) : ''}
              </div>
          )
        }, {
          Header: 'Options',
          Cell: row => (
              <div id={row.original.name} className="options">
                  <ActionButton small={true} action={() => { this.props.onButtonClick("Edit", row.original) }} title={'Edit'} />
                  <ActionButton small={true} action={() => { this.props.onButtonClick("Results", row.original) }} title={'Results'} />
                  <ActionButton small={true} action={() => { this.props.onButtonClick("Delete", row.original) }} title={'Delete'} />
              </div>
          )
        }];

        return (
            data ?
            <div>
                <ReactTable
                    data={[...data]}
                    columns={columns}
                    showPagination={false}
                    sortable={false}
                    resizable={false}
                    loadingText=""
                    defaultPageSize={data.length}
                    manual
                    className="motm-table"
                />
            </div>
            :
            ''
        );
    }
}

export default CSSModules(MotmTable, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });