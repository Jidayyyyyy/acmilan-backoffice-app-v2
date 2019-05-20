import React, { Component } from 'react';
import { connect } from 'react-redux';
import moment from 'moment-timezone';

import CSSModules from 'react-css-modules';

import { action as informationOffersAction } from '../../Actions/informationOffersActions';
import { action as notifsAction } from '../../Actions/notificationsActions';
import { informationOffersConstants } from '../../constants/informationOffersConstants';

import Search from '../common/search/Search';
import FormModal from '../common/form_modal/FormModal';
import Promotion from './components/Promotion';
import ErrorForm from '../common/error/Error';

import styles from './InformationOffers.css';

class InformationOffers extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalIsOpen: false,
            promotion: {},
            typeModal: null,
            element: null,
            formValid: false,
            formular: {
                inputs: [],
                layoutButton: "",
                closeLibelle: "",
                showLibelle: true,
                isForm: "promotion"
            }
        };
        this.showModal = this.showModal.bind(this);
        this.getFormular = this.getFormular.bind(this);
        this.closeModal = this.closeModal.bind(this);
        this.deletePromotion = this.deletePromotion.bind(this);
        this.createPromotion = this.createPromotion.bind(this);
        this.changeVisibility = this.changeVisibility.bind(this);
        this.validateField = this.validateField.bind(this);
    }

    componentDidMount() {
        this.props.initPromotions();
    }

    getFormular() {
        if (this.state.typeModal === "Delete") {
            return {
                ...this.state.formular,
                layoutButton: "Delete",
                closeLibelle: "Cancel"
            };
        } else {
            return {
                ...this.state.formular,
                inputs: [
                    {
                        type: "text",
                        label: "Title",
                        name: "title",
                        isLarge: true,
                        isMandatory: true
                    },
                    {
                        type: "file",
                        label: "Add a picture",
                        name: "image",
                        isLarge: true,
                        isMandatory: true
                    },
                    {
                        type: "select",
                        label: "In-app direction",
                        name: "in_app_direction",
                        options: informationOffersConstants.direction
                    },
                    {
                        type: "text",
                        label: "Url link",
                        name: "url"
                    },
                    {
                        type: "datetime-local",
                        label: "Start",
                        name: "start_date",
                        isMandatory: false
                    },
                    {
                        type: "datetime-local",
                        label: "End",
                        name: "end_date",
                        isMandatory: true
                    },
                    {
                        type: "boolean",
                        label: "Push",
                        name: "push_notification",
                        isLarge: true
                    }
                ],
                extra_inputs: [
                    {
                        type: "text",
                        label: "Title",
                        name: "push_title",
                        isMandatory: true
                    },
                    {
                        type: "text",
                        label: "Message",
                        name: "push_message",
                        isLarge: true,
                        isMandatory: true
                    },
                    {
                        type: "text",
                        label: 'Location',
                        placeholder: 'Longitude',
                        name: "push_longitude",
                        isSmall: true
                    },
                    {
                        type: "text",
                        label: ' ',
                        name: "push_latitude",
                        placeholder: 'Latitude',
                        isSmall: true
                    },
                    {
                        type: "text",
                        label: ' ',
                        name: "push_radius",
                        placeholder: 'Radius',
                        isSmall: true
                    },
                    {
                        type: "text",
                        label: "Media",
                        name: "push_media"
                    }
                ]
            };
        }
    }

    async showModal(type, element) {
        await this.setState({
            formValid: false,
            modalIsOpen: true,
            typeModal: type,
            promotion: {
                start_date: moment()
            }
        });

        if (type !== 'Create') {
            this.initPromotion(element);
            this.setState({
                formValid: false
            });
        }
    }

    initPromotion(element) {
        this.setState({
            promotion: element,
            formValid: true
        });
    }

    async createPromotion(values) {
        let validation = this.state.promotion || {};

        values.forEach(item => {
            let value = item.value;
            if (item.type === 'datetime-local') {
                value = moment(item.value,"X").format('X');
                value = parseInt(value, 10);
            }
            validation = {
                ...validation,
                [item.name]: value || false
            };
        });

        if (this.state.promotion.id) {
            await this.props.updatePromotion(validation);
        } else {
            await this.props.createPromotion(validation);
        }
        if (validation.push_title && validation.push_message) {
            await this.props.createNotification(validation);
        }

        this.closeModal();
    }

    deletePromotion() {
        this.props.deletePromotion(this.state.promotion.id);
        this.closeModal();
    }

    closeModal() {
        if (this.props.request_info !== 'pending') {
            this.setState({
                modalIsOpen: false
            });
        }
    }

    changeVisibility(data) {
        const validation = {
            ...data,
            active: !data.active
        };

        this.props.updatePromotion(validation);
    }

    validateField(inputValues) {
        let validation = {};
        inputValues.forEach((item) => {
          validation = {
            ...validation,
            [item.name]: item.value
          };
        });
        const conditionValues = (validation.title && /\S/.test(validation.title) && validation.title.length > 0 && validation.image && validation.image.length > 0 && validation.push_title && validation.push_title.length > 0 && validation.push_message && validation.push_message.length > 0) ||
                                (!validation.push_title && validation.title && /\S/.test(validation.title) && validation.title.length > 0 && validation.image && validation.image.length > 0)!== undefined;
        const conditionDate = moment(validation.end_date,"X").format('X') > parseInt(moment().tz('Australia/Sydney').format('X'), 10) &&
                              moment(validation.end_date,"X").format('X') > moment(validation.start_date,"X").format('X');

        if (conditionValues && conditionDate) {
            if (validation.in_app_direction && validation.in_app_direction.length > 0 && validation.url && validation.url.length > 0) {
                this.setState({ formValid: false });
            } else {
                this.setState({ formValid: true });
            }
        } else {
          this.setState({
            formValid: false
          });
        }
    }

    render() {
        const { promotions } = this.props;
        const { typeModal } = this.state;
        const modalTitle = typeModal + " an offer";
        const actionButtons = [{
            action: this.showModal,
            title: 'Create an offer',
            type: "Create"
        }];
        const formularValue = this.getFormular();

        return (
            <div styleName="container">
                <Search
                    items={promotions}
                    buttons={actionButtons}
                    keys='title'
                />
                <FormModal
                    formularValue={formularValue}
                    formValid={typeModal === "Delete" ? true : this.state.formValid}
                    validateField={this.validateField}
                    handleSubmit={typeModal === "Delete" ? this.deletePromotion : this.createPromotion}
                    element={this.state.promotion}
                    modalIsOpen={this.state.modalIsOpen}
                    closeModal={this.closeModal}
                    title={modalTitle}
                />
                <ErrorForm />
                <div styleName="content-body">
                    {promotions && promotions.length > 0
                        ?
                        <Promotion
                            data={promotions}
                            deletePromotion={this.showModal}
                            editPromotion={this.showModal}
                            changeVisibility={this.changeVisibility}
                        />
                        :
                        <h2 styleName="empty-title">No promotions available</h2>
                    }
                </div>
            </div>
        );
    }
}

const mapStateToProps = ({ promotions }) => {
    return {
        promotions: promotions.promotionList,
        request_info: promotions.request_info
    }
};

const mapDispatchToProps = dispatch => ({
    initPromotions() {
        dispatch(informationOffersAction.fetchPromotions());
    },
    async createPromotion(value) {
        await dispatch(informationOffersAction.createPromotion(value));
        await dispatch(informationOffersAction.fetchPromotions());
    },
    async updatePromotion(values) {
        await dispatch(informationOffersAction.updatePromotion(values));
        await dispatch(informationOffersAction.fetchPromotions());
    },
    async deletePromotion(id) {
        await dispatch(informationOffersAction.deletePromotion(id));
        await dispatch(informationOffersAction.fetchPromotions());
    },
    createNotification(body) {
        dispatch(notifsAction.createNotification(body));
    }
});

const ComponentCSS = CSSModules(InformationOffers, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default connect(mapStateToProps, mapDispatchToProps)(ComponentCSS);
