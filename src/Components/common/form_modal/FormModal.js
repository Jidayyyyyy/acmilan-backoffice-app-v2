/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import Modal from 'react-modal';
import Formular from '../formular/Formular';
import classNames from 'classnames';

import CSSModules from 'react-css-modules';

import styles from './FormModal.css';

Modal.setAppElement('#root');

class FormModal extends Component {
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
                    <div styleName="modal-header">
                            {this.props.title}
                    </div>
                    <Formular
                        formularValue={this.props.formularValue}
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
