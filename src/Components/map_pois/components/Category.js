/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import ReactTable from "react-table";

import CSSModules from 'react-css-modules';

import ActionButton from '../../common/actionbutton/ActionButton';

import styles from '../MapPOIs.css';

class Category extends Component {
  render() {
    const data = this.props.data;
  
    const columns = [{
      Header: 'POI name',
      accessor: 'title',
      minWidth: 100
    }, {
      Header: 'Description',
      accessor: 'description',
      minWidth: 130
    }, {
      Header: 'Image (URL)',
      accessor: 'image',
      Cell: (data) => (
        <a id={data.original.title} className={this.props.styles['category-img-link']} href={data.original.image} target='_blank' rel="noopener noreferrer">{data.original.image}</a>
      ),
      minWidth: 130
    }, {
      Header: 'Level',
      accessor: 'level',
      minWidth: 40
    }, {
      Header: 'Bay',
      accessor: 'bay',
      minWidth: 40
    }, {
      Header: 'GPS Coordinates',
      Cell: (data) => (
        <div className={this.props.styles['category-coordinates']}>{data.original.latitude} {data.original.longitude}</div>
      ),
      minWidth: 110
    }, {
      Header: 'Options',
      Cell: (data) => (
        <div className="options">
          <ActionButton small={true} action={() => this.props.openModalPOI('Edit', data.original)} title={'Edit'} />
          <ActionButton small={true} action={() => this.props.openModalPOI('Delete', data.original)} title={'Delete'} />
        </div>
      )
    }]

    return (
      <div>
        <h2 styleName="category-title" id={this.props.title}>
          <strong>{this.props.title}</strong>
          <ActionButton small={true} action={() => this.props.openModalCategory('Delete', this.props.category)} title={'Delete'} />
          <ActionButton small={true} action={() => this.props.openModalCategory('Edit', this.props.category)} title={'Edit'} />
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
