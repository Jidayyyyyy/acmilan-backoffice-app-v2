import React, { Component } from 'react';
import { connect } from 'react-redux';

import CSSModules from 'react-css-modules';

import styles from './Error.css';

class ErrorForm extends Component {
    constructor(props) {
        super(props);
        this.state = {
            message: null
        };
    }

    componentDidUpdate(prevProps) {
        if (prevProps.promotionsMessage !== this.props.promotionsMessage || prevProps.customer_fbMessage !== this.props.customer_fbMessage ||
            prevProps.fotofanMessage !== this.props.fotofanMessage || 
            prevProps.loginMessage !== this.props.loginMessage || prevProps.map_poisMessage !== this.props.map_poisMessage ||
            prevProps.parkingsMessage !==this.props.parkingsMessage || prevProps.quizzesMessage !==this.props.quizzesMessage ||
            prevProps.motmMessage !== this.props.motmMessage) {
          this.setState({
            message: this.props.promotionsMessage || this.props.customer_fbMessage || this.props.fotofanMessage || this.props.loginMessage || this.props.map_poisMessage || this.props.parkingsMessage || this.props.quizzesMessage || this.props.motmMessage || ''
          })
        }
    }
    
    render() {
        return (
            this.state.message ?
            <div styleName='errorForm'>
                {this.state.message}
            </div>
            : <span/>
        );
    }
}

const mapStateToProps = (store) => {
    return {
        promotionsMessage: store.promotions.error,
        customer_fbMessage: store.customer_fb.error,
        fotofanMessage: store.fotofan.error,
        motmMessage: store.motm.error,
        loginMessage: store.login.error,
        map_poisMessage: store.map_pois.error,
        parkingsMessage: store.parkings.error,
        quizzesMessage: store.quizzes.error
    }
};

const ComponentCSS = CSSModules(ErrorForm, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default connect(mapStateToProps, null)(ComponentCSS);