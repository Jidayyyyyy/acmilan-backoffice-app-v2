/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import ReactTable from "react-table";
import Switch from "react-switch";

import CSSModules from 'react-css-modules';

import ActionButton from '../../common/actionbutton/ActionButton';

import styles from '../Fotofan.css';

class Category extends Component {
  render() {
    const data = this.props.data;
  
    const columns = [{
      Header: 'Sticker name',
      minWidth: 100,
      Cell: data => <div id={data.original.name}>{data.original.name}</div>
    }, {
      Header: 'Weblink',
      Cell: (data) => (
        <a href={data.original.picture_url} target='_blank' rel="noopener noreferrer">{data.original.picture_url}</a>
      ),
      minWidth: 130
    }, {
      Header: 'Options',
      Cell: (data) => (
        <div className="options">
          <ActionButton small={true} action={() => this.props.openModalSticker('Edit', data.original)} title={'Edit'} />
          <ActionButton small={true} action={() => this.props.openModalSticker('Delete', data.original)} title={'Delete'} />
          <Switch
            onChange={() => this.props.changeVisibility(data.original)}
            checked={data.original.is_active}
            id="normal-switch"
            onColor="#c90d0f"
            uncheckedIcon={false}
            checkedIcon={false}
          />
        </div>
      )
    }]

    return (
      <div>
        <h2 styleName="category-title" id={this.props.title}>
          <strong>{this.props.title}</strong>
          <ActionButton small={true} action={() => this.props.openModalCategory('Delete', this.props.category)} title={'Delete'} />
          {/* <ActionButton small={true} action={() => this.props.openModalCategory('Edit', this.props.category)} title={'Edit'} /> */}
        </h2>
        { this.props.data && this.props.data.length > 0
          ?
          <ReactTable
            data={data}
            columns={columns}
            showPagination={false}
            sortable={false}
            resizable={false}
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

export default CSSModules(Category, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });
