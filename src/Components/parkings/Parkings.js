import React, { Component } from 'react';
import { connect } from 'react-redux';

import CSSModules from 'react-css-modules';

import { action as parkingsAction } from '../../Actions/parkingsActions';

import Search from '../common/search/Search';
import FormModal from '../common/form_modal/FormModal';
import Parking from './components/Parking';
import ErrorForm from '../common/error/Error';

import styles from './Parkings.css';

class Parkings extends Component {
	constructor(props) {
		super(props)
		this.state = {
			searchTerm: '00',
			modalIsOpen: false,
			parking: {},
			idParking: null,
			typeModal: null,
			element: null,
			formValid: false,
			formular: {
				inputs: [],
				layoutButton: "",
				closeLibelle: "",
				showLibelle: true,
				isForm: "parking"
			}
		};
		this.showModal = this.showModal.bind(this);
		this.validateField = this.validateField.bind(this);
		this.getFormular = this.getFormular.bind(this);
		this.closeModal = this.closeModal.bind(this);
		this.deleteParking = this.deleteParking.bind(this);
		this.createParking = this.createParking.bind(this);
		this.changeCapacity = this.changeCapacity.bind(this);
	}

	componentDidMount() {
		this.props.initParkings();
	}

	componentDidUpdate(prevProps) {
		if (prevProps.request_info !== this.props.request_info) {
			this.props.initParkings();
		}
		if (prevProps.error !== this.props.error) {
			this.setState({
				error: this.props.error
			});
		}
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
						label: "Car park name",
						name: "name",
						isMandatory: true
					},
					{
						type: "textarea",
						label: "Description",
						name: "description",
						isMandatory: true
					}
				],
			};
		}
	}

	async showModal(type, element) {
		await this.setState({
			modalIsOpen: true,
			typeModal: type
		});
		if (type !== 'Create') {
			this.initParking(element);
		}
	}

	initParking(element) {
		this.setState({
			parking: element,
			idParking: element.id,
			formValid: true
		});
	}

	validateField(inputValues) {
		let validation = {};
		inputValues.map(item => {
			validation = {
				...validation,
				[item.name]: item.value
			};
			return null;
		});
		if (validation.name && validation.name !== "" && /\d/.test(validation.name) && /([A-Za-z])/g.test(validation.name) && validation.description && validation.description !== "") {
			this.setState({ formValid: true });
		} else {
			this.setState({
				formValid: false
			});
		}
	}

	createParking(value) {
		let validation = this.state.parking || {};
		value.map(item => {
			validation = {
				...validation,
				[item.name]: item.value
			}
			return null;
		});
		if (this.state.parking.id) {
				this.props.updateParking(validation);
		} else {
			validation = {
				...validation,
				capacity: "full"
			};
			this.props.createParking(validation);
		}
		this.closeModal();
	}

	deleteParking() {
		this.props.deleteParking(this.state.idParking);
		this.closeModal();
	}

	closeModal() {
		this.setState({
			typeModal: null,
			parking: {},
			idParking: null,
			formValid: false,
			modalIsOpen: false
		});
	}

	changeCapacity(id, capacity) {
		const validation = {
			id: id,
			capacity: capacity
		};
		this.props.updateParking(validation);
	}

	compare(a, b) {
		if (a.name < b.name)
				return -1;
		if (a.name > b.name)
				return 1;
		return 0;
	}

	render() {
		const { parkings } = this.props;
		const { typeModal, parking } = this.state;
		const modalTitle = typeModal + ' a car park';
		const actionButtons = [{
			action: this.showModal,
			title: 'Create a new car park',
			type: "Create"
		}];
		const formularValue = this.getFormular();

		return (
			<div styleName="container">
					<Search
						items={parkings}
						keys="name"
						buttons={actionButtons}
					/>
					<FormModal
						formularValue={formularValue}
						validateField={this.validateField}
						formValid={this.state.formValid}
						handleSubmit={typeModal === "Delete" ? this.deleteParking : this.createParking}
						element={parking}
						modalIsOpen={this.state.modalIsOpen}
						stylesModal="modalParking"
						closeModal={this.closeModal}
						title={modalTitle}
					/>
					<ErrorForm />
					<div styleName="content-body">
						{	parkings && parkings.length > 0
							?
							<Parking
								data={parkings}
								deleteParking={this.showModal}
								editParking={this.showModal}
								changeCapacity={this.changeCapacity}
							/>
							:
							<h2 styleName="empty-title">No parkings available</h2>
						}
					</div>
			</div>
		);
	}
}

const mapStateToProps = ({ parkings }) => ({
	parkings: parkings.parkingList,
	request_info: parkings.request_info
});

const mapDispatchToProps = dispatch => ({
	initParkings() {
		dispatch(parkingsAction.fetchParkings());
	},
	async createParking(value) {
		await dispatch(parkingsAction.createParking(value));
		dispatch(parkingsAction.fetchParkings());
	},
	async updateParking(values) {
		await dispatch(parkingsAction.updateParking(values));
		dispatch(parkingsAction.fetchParkings());
	},
	async deleteParking(id) {
		await dispatch(parkingsAction.deleteParking(id));
		dispatch(parkingsAction.fetchParkings());
	}
});

const ComponentCSS = CSSModules(Parkings, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default connect(mapStateToProps, mapDispatchToProps)(ComponentCSS);
