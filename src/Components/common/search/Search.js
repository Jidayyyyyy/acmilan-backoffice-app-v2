/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import SearchInput, { createFilter } from 'react-search-input';

import CSSModules from 'react-css-modules';
import classNames from 'classnames';

import ActionButton from '../actionbutton/ActionButton';

import search from './img/search.svg';

import styles from './Search.css';

class Search extends Component {
  constructor(props) {
    super(props)
    this.state = {
      searchValue: '',
      searchTerm: '00000',
      updated: false
    };
    this.searchUpdated = this.searchUpdated.bind(this);
  }

  searchUpdated(term) {
    if (term && !this.state.updated) {
      this.setState({
        searchValue: term,
        searchTerm: term
      });
    } else {
      this.setState({
        searchTerm: '00000',
        updated: false
      });
    }
  }

  resetSearch(e, value) {
    const newValue = typeof value === 'object' ? value.en : value;

    e.persist();

    this.setState({
      searchValue: newValue || '',
      searchTerm: '00000',
      updated: true
    });
  }

  render() {
    const KEYS_TO_SHOW = this.props.keysValue || this.props.keys;
    const KEYS_TO_FILTERS = this.props.keys;
    const filteredItems = this.props.items && this.props.items.length > 0 ? this.props.items.filter(createFilter(this.state.searchTerm, KEYS_TO_SHOW)) : [];
    const actionButtons = this.props.buttons.map((button, i) => {
      return (
        <div key={i} styleName="actions-container">
          <ActionButton disabled={button.disabled} action={() => button.action(button.type)} title={button.title} name={button.name || ''} />
        </div>
      );
    });
    const nameSearchInput = classNames({
      "content-actions-search": true,
      "small": this.props.valuesShow
    });
    const nameActionButton = classNames({
      "content-actions-buttons": true,
      "large": this.props.valuesShow
    });

    return (
      <div styleName="container">
        <div styleName={nameSearchInput}>
          <SearchInput className="search-input" onChange={this.searchUpdated} value={this.state.searchValue} />
          <img src={search} alt="Search" />
          <div styleName="search-list-results">
            {filteredItems.map((item, i) => {
              if (KEYS_TO_SHOW.length === 1 && KEYS_TO_SHOW[0].includes('.')) {
                const filteredKeys = KEYS_TO_SHOW[0].split('.');

                if (item[filteredKeys[0]][filteredKeys[1]]) {
                  return (
                    <div styleName="search-input-result" key={i} onClick={e => this.resetSearch(e, item[filteredKeys[0]])}>
                      <a href={'#' + item[filteredKeys[0]][filteredKeys[1]]}>{item[filteredKeys[0]][filteredKeys[1]]}</a>
                    </div>
                  );
                } else {
                  return item[filteredKeys[0]].map((obj, n) => {
                    return (
                      <div styleName="search-input-result" key={n} onClick={e => this.resetSearch(e, obj[filteredKeys[1]])}>
                        <a href={'#' + obj[filteredKeys[1]]}>{obj[filteredKeys[1]]}</a>
                      </div>
                    );
                  });
                }
              } else if (KEYS_TO_SHOW.length === 2) {
                const filteredKeys = KEYS_TO_SHOW[1].split('.');
                const subItems = item[filteredKeys[0]].filter(createFilter(this.state.searchTerm, filteredKeys[1]));
                const elSubItems = subItems.map((subItem, i) => {
                  return (
                    <div styleName="search-input-result" key={i} onClick={e => this.resetSearch(e, subItem[filteredKeys[1]])}>
                      <a key={i} href={'#' + subItem[filteredKeys[1]]}>{subItem[filteredKeys[1]]}</a>
                    </div>
                  );
                });

                return (
                  <div key={i}>
                    <div styleName="search-input-result" onClick={e => this.resetSearch(e, item[KEYS_TO_SHOW[0]])}>
                      <a href={'#' + item[KEYS_TO_FILTERS[0]]}><i><strong>Category</strong></i> {item[KEYS_TO_SHOW[0]]}</a>
                    </div>
                    {elSubItems}
                  </div>
                );
              }

              return (
                <div styleName="search-input-result" key={i} onClick={e => this.resetSearch(e, item[KEYS_TO_SHOW])}>
                  <a href={'#' + item[KEYS_TO_FILTERS]}>{item[KEYS_TO_SHOW]}</a>
                </div>
              );
            })}
          </div>
        </div>
        <div styleName={nameActionButton}>
          {actionButtons}
          {this.props.valuesShow ?
            <div styleName="values-show">
              {this.props.valuesShow.map((item, i) => {
                return (
                  <span key={i}> <span styleName={item.title}>{item.title} = {item.value}</span>{i + 1 < this.props.valuesShow.length ? ' -' : null}</span>
                );
              })}
            </div>
            :
            null
          }
        </div>
      </div>
    );
  }

}
export default CSSModules(Search, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });
