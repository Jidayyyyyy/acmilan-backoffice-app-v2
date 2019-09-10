/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import Modal from 'react-modal';
import Formular from '../formular/Formular';
import classNames from 'classnames';

import CSSModules from 'react-css-modules';

import styles from './FormModal.css';

Modal.setAppElement('#root');

class FormModal extends Component {
    getInfoResultsHeader = () => {
        return (
            <React.Fragment>
                <p>{this.props.element.matchName}</p>
                <p>{this.props.element.total_votes} votes</p>
            </React.Fragment>
        );
    }

    render() {
        var modalClassName = classNames({
            'modal-container': true,
            [this.props.stylesModal] : this.props.stylesModal
        });
        return (
            <div>
                <Modal
                    isOpen={this.props.modalIsOpen}
                    onRequestClose={this.props.closeModal}
                    styleName={modalClassName}
                    overlayClassName={this.props.styles["modal-overlay"]}
                >
                    {
                        !this.props.formularValue.infoModal ?
                        <div styleName="modal-header">
                            {this.props.title}
                        </div> :
                        <div styleName="info-modal-header">
                            <div></div>
                            <div styleName="title">
                                {this.getInfoResultsHeader()}
                            </div>
                            <div styleName="close-button" onClick={this.props.closeModal}>close</div>
                        </div>
                    }
                    <Formular
                        formularValue={this.props.formularValue}
                        updateField={this.props.updateField}
                        validateField={this.props.validateField}
                        formValid={this.props.formValid}
                        element={this.props.element}
                        handleSubmit={this.props.handleSubmit}
                        error={this.props.error}
                        closeModal={this.props.closeModal}
                    />
                </Modal>
            </div>
            
        );
    }
}

export default CSSModules(FormModal, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });
