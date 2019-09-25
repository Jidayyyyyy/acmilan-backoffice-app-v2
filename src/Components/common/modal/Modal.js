import React from 'react';
import CSSModules from 'react-css-modules';

import styles from './Modal.css';

class Modal extends React.Component {
  componentDidMount() {
    document.addEventListener('keydown', this.handleKeyDown, false);
  }

  componentWillUnmount() {
    document.removeEventListener('keydown', this.handleKeyDown, false);
  }

  handleKeyDown = ({ keyCode }) => {
    const { onHide } = this.props;
    if (keyCode === 27) onHide();
  };

  render() {
    const { show, onHide, title, subTitle, withCloseButton, children } = this.props;
    return (
      show ? (
        <div styleName="wrapper">
          <div styleName="modal-window">
          <div styleName="modal-header">
              <div></div>
              <div styleName="title">
                <p>{title}</p>
                <p>{subTitle && subTitle}</p>
              </div>
              <div>
                {withCloseButton && <div styleName="close-button" onClick={onHide}>close</div>}
              </div>
          </div>
            {children}
          </div>
        </div>
      ) : (false)
    );
  }
}

export default CSSModules(Modal, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });
