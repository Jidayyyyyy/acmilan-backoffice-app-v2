import React, { Component } from 'react';
import { Dropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap';
import ReactTable from "react-table";

import CSSModules from 'react-css-modules';

import ActionButton from '../../common/actionbutton/ActionButton';

import styles from '../Parkings.css';

class Parking extends Component {
    constructor(props) {
        super(props);
        this.toggle = this.toggle.bind(this);
        this.state = {
            dropdownOpen: {},
            columns: [{
                Header: 'Car Parks',
                id: () => 'myProperty',
                minWidth: 100,
                Cell: row => (
                    <strong>{row.original.name}</strong>
                )
            }, {
                Header: 'Capacity',
                minWidth: 100,
                Cell: row => (
                    <Dropdown isOpen={this.state.dropdownOpen[row.original.id]} toggle={()=>this.toggle(row.original.id)}>
                        <DropdownToggle caret >
                            {row.original.capacity.replace(/^\w/, c => c.toUpperCase())}
                        </DropdownToggle>
                        <DropdownMenu>
                            <DropdownItem onClick={()=>this.toggle(row.original.id,"limited space")} >Limited space</DropdownItem>
                            <DropdownItem onClick={()=>this.toggle(row.original.id,"available")} >Available</DropdownItem>
                            <DropdownItem onClick={()=>this.toggle(row.original.id,"full")} >Full</DropdownItem>
                        </DropdownMenu>
                    </Dropdown>
                )
            }, {
                Header: 'Description',
                accessor: 'description',
                minWidth: 130
            }, {
                Header: 'Options',
                Cell: row => (
                    <div id={row.original.name} className="options">
                        <ActionButton small={true} action={() => { this.props.editParking("Edit", row.original) }} title={'Edit'} />
                        <ActionButton small={true} action={() => { this.props.deleteParking("Delete", row.original) }} title={'Delete'} />
                    </div>
                )
            }]
        };
    }

    toggle(id,capacity=null) {
        if (capacity) {
            this.props.changeCapacity(id,capacity)
        } else {
            this.setState(prevState => ({
                dropdownOpen: {
                    [id] : !prevState.dropdownOpen[id]
                }
            }));
        }
    }

    render() {
        const { data } = this.props;
        const { columns } = this.state;

        return (
            data
            ?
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
            :
            ''
        );
    }
}

export default CSSModules(Parking, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });
