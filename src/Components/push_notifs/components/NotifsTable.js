/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import classNames from 'classnames';
import ReactTable from "react-table";
import moment from 'moment';

import CSSModules from 'react-css-modules';

import styles from '../Notifications.css';

class NotifsTable extends Component {
  render() {
    const data = this.props.data;
  
    const columns = [{
      Header: 'Status',
      minWidth: 90,
      Cell: row => {
        let status = 'in-progress';

        if (row.original.cancel) {
          status = 'canceled';
        }
        else if (row.original.remaining === 0) {
          status = 'delivered';
        }

        return <span className={classNames(this.props.styles['entry-status'], this.props.styles[`entry-${status}`])}>{status}</span>;
      }
    }, {
      Header: 'Created',
      accessor: 'send_after',
      minWidth: 100,
      Cell: row => (
        <div className={this.props.styles['entry-created']}>
          <div>
            <span>{moment(row.value * 1000).format('DD/MM/YY - h:mm a')}</span>
          </div>
          <div className={this.props.styles['entry-grey']}>
            <span>{`${moment().diff(moment(row.value * 1000), 'days')} days & ${moment().diff(moment(row.value * 1000), 'hours') % 24} hours ago`}</span>
          </div>
        </div>
      )
    }, {
      Header: 'Message',
      accessor: 'contents',
      minWidth: 180,
      Cell: row => (
        <div className={this.props.styles['entry-contents']}>
          <p className={this.props.styles['entry-title']} id={row.original.headings.en}>{row.original.headings.en}</p>
          <p>{row.value.en}</p>
        </div>
      )
    }, {
      Header: 'Sent to',
      accessor: 'successful',
      minWidth: 70
    }, {
      Header: 'Opened',
      accessor: 'converted',
      minWidth: 70,
      Cell: row => <span>{((row.value / (row.original.successful + row.original.failed)) * 100).toFixed(2)}%</span>
    }]

    return (
      <div>
        { this.props.data && this.props.data.length > 0
          ?
          <ReactTable
            data={data}
            columns={columns}
            showPagination={false}
            resizable={false}
            sortable={false}
            defaultPageSize={this.props.data.length}
            manual
          />
          :
          ''
        }
      </div>
    );
  }
}

export default CSSModules(NotifsTable, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });
