/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import ReactTable from "react-table";
import Switch from "react-switch";
import classNames from 'classnames';

import CSSModules from 'react-css-modules';

import icon_export from '../img/export_icon.svg';

import ActionButton from '../../common/actionbutton/ActionButton';

import styles from '../CustomerFeedback.css';

class Surveys extends Component {
  shouldComponentUpdate(nextProps) {
    if (this.props.data.length === nextProps.data.length) {
      return false;
    }
    return true;
  }

  getMaxAnswer = (data) => {
    let maxAnswer = 0;

    data.original.questions.forEach(question => {
      if (question.count_answer > maxAnswer) {
        maxAnswer = question.count_answer;
      }
    });

    return maxAnswer;
  };

  render() {
    const data = this.props.data;

    const columns = [{
      Header: 'Questions',
      accessor: 'title',
      width: 240,
      expander: true,
      Expander: data => (
        <div className={classNames({
          [styles["survey-title"] || this.props.styles["survey-title"]]: true,
          [styles["active"] || this.props.styles["active"]]: data.isExpanded
        })}>
          {data.original.title}
        </div>
      )
    }, {
      Header: 'Answers',
      accessor: 'answers',
      Cell: (data) => <div>{this.getMaxAnswer(data)}</div>,
      minWidth: 40
    }, {
      Header: 'Average Result',
      accessor: 'average_results',
      Cell: (data) => <div>{(Math.round(data.original.average_answer * 100) / 100).toString()}</div>,
      minWidth: 40
    }, {
      Header: 'Options',
      Cell: (data) => (
        <div className="options">
          <ActionButton small={true} action={() => this.props.actionSurvey('Edit', data.original)} title={'Edit'} />
          <ActionButton small={true} action={() => this.props.actionSurvey('Delete', data.original)} title={'Delete'} />
          <ActionButton small={true} action={() => this.props.exportSurvey(data.original)} title={'Export'} image={icon_export} />
          <Switch
            onChange={() => this.props.changeVisibility(data.original)}
            checked={data.original.allow}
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
            SubComponent={data => (
              data.original.questions.map((question, i) => {
                if (question.title) {
                  return (
                    <div key={i} className={styles["expanded-question"] || this.props.styles["expanded-question"]}>
                      <div className={styles["expanded-question-container"] || this.props.styles["expanded-question-container"]}>
                        <div className={styles["expanded-question-title"] || this.props.styles["expanded-question-title"]}>
                          {question.title}
                        </div>
                        <div className={styles["expanded-question-answers"] || this.props.styles["expanded-question-answers"]}></div>
                        <div className={styles["expanded-question-results"] || this.props.styles["expanded-question-results"]}>
                          {(Math.round(question.average_answer * 100) / 100).toString()}
                        </div>
                      </div>
                    </div>
                  );
                }

                return false;
              })
            )}
          />
          :
          ''
        }
      </div>
    );
  }
}

export default CSSModules(Surveys, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });
