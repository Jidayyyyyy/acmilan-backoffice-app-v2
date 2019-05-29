import React, { Component } from 'react';
import Switch from "react-switch";
import ReactTable from "react-table";
import moment from 'moment';

import CSSModules from 'react-css-modules';

import ActionButton from '../../common/actionbutton/ActionButton';

import styles from '../InformationOffers.css';

class Promotion extends Component {
    constructor(props) {
        super(props);
        this.state = {
            dropdownOpen: {},
            columns: [{
                Header: 'Title',
                id: () => 'myProperty',
                minWidth: 50,
                Cell: row => (
                    <strong id={row.original.title}>{row.original.title}</strong>
                )
            }, {
                Header: 'In-app direction',
                minWidth: 80,
                Cell: row => (
                    <span>
                        <strong>
                            {   row.original.in_app_direction
                                ?
                                row.original.in_app_direction.replace(/^\w/, c => c.toUpperCase())
                                :
                                ''
                            }
                        </strong>
                    </span>
                )
            }, {
                Header: 'Weblink',
                minWidth: 130,
                Cell: row => (
                    <a href={row.original.url} target='_blank' rel="noopener noreferrer">{row.original.url}</a>
                )
            }, {
                Header: 'Expiry',
                minWidth: 50,
                Cell: row => {
                    var date = moment(row.original.end_date, "X").format("DD/MM/YY");
                    return (
                        <div>
                            <strong>{date}</strong>
                        </div>
                    );
                }
            },{
                Header: 'Options',
                Cell: row => (
                    <div id={row.original.name} className="options">
                        <ActionButton small={true} action={() => { this.props.editPromotion("Edit", row.original) }} title={'Edit'} />
                        <ActionButton small={true} action={() => { this.props.deletePromotion("Delete", row.original) }} title={'Delete'} />
                        <Switch
                            onChange={()=>this.props.changeVisibility(row.original)}
                            checked={row.original.active}
                            id="normal-switch"
                            onColor="#c90d0f"
                            uncheckedIcon={false}
                            checkedIcon={false}
                        />
                    </div>
                )
            }]
        };
    }

    shouldComponentUpdate(nextProps, nextState) {
        if (this.props.data !== nextProps.data) {
          return true;
        }
        return false;
    }

    render() {
        const { data } = this.props;
        const {columns}  = this.state

        return (
            data ?
            <div>
                <ReactTable
                    data={data}
                    columns={columns}
                    showPagination={false}
                    sortable={false}
                    resizable={false}
                    loadingText=""
                    defaultPageSize={data.length}
                    manual
                />
            </div>
            :null
        );
    }
}

export default CSSModules(Promotion, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });