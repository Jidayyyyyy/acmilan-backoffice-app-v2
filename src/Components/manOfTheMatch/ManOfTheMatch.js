import React, { Component } from 'react';
import { connect } from 'react-redux';
import moment from 'moment-timezone';

import CSSModules from 'react-css-modules';

import { action as motmAction } from '../../Actions/manOfTheMatchActions';

import Search from '../common/search/Search';
import FormModal from '../common/form_modal/FormModal';
import MotmTable from './components/MotmTable';
import ErrorForm from '../common/error/Error';

import styles from './ManOfTheMatch.css';

class ManOfTheMatch extends Component {
	state = {
		// searchTerm: '00',
		typeModal: null,
		motm: {},
		idMotm: null,
		formValid: false,
		modalIsOpen: false,
		formular: {
			inputs: [],
			layoutButton: "",
			closeLibelle: "",
			showLibelle: true,
			isForm: "motm"
		}
	};

	componentDidMount() {
		this.props.initMotms();
		this.props.initMatches();
		this.props.initLineup();
	}

	componentDidUpdate(prevProps) {
		if (prevProps.request_info !== this.props.request_info) {
			this.props.initMotm();
		}
		if (prevProps.error !== this.props.error) {
			this.setState({
				error: this.props.error
			});
		}
	}

	getFormular = () => {
		const { matches, lineup } = this.props;
		let formular = {};
    switch (this.state.typeModal) {
      case 'Delete':
        formular = {
					...this.state.formular,
					layoutButton: "Delete",
					closeLibelle: "Cancel"
				};
        break;
			case 'Results':
				formular = {
					...this.state.formular,
					infoModal: true,
					inputs: [
						{
							type: "results-info",
							name: "results-info",
						},
					],
				}
				break;
			default:
			formular = {
				...this.state.formular,
				inputs: [
					{
						type: "select",
						label: "Match",
						name: "match",
						isEdit: this.state.typeModal === 'Edit',
						options: matches,
					},
					{
							type: "datetime-local",
							label: "Start",
							name: "start_date",
							isImage: false,
							isMandatory: false
					},
					{
							type: "datetime-local",
							label: "End",
							name: "end_date",
							isImage: false,
							isMandatory: false
					},
					{
							type: "checkbox-list-limit",
							countLimit: 4,
							name: "checkbox-list-limit",
							isMandatory: false,
							options: lineup && lineup.sort((a, b) => a.name - b.name)
					},
				],
			};
      break;
		};
		return formular;
	}

	showModal = async (type, element) => {
		await this.setState({
			modalIsOpen: true,
			typeModal: type
		});
		if (type !== 'Create') {
			this.initMotm(element);
		}
	}

	initMotm = async (element) => {
		element = {
			...element,
			"checkbox-list-limit": element.players.map(player => player.player_provider_id),
		}
		await this.setState({
			motm: element,
			idMotm: element.id,
			formValid: true
		});
	}

	validateField = (inputValues) => {
		let validation = {};
		inputValues.forEach(item => {
			validation = {
				...validation,
				[item.name]: item.value
			};
		});
		if (validation.match && validation.start_date && validation.end_date && validation['checkbox-list-limit'] && validation['checkbox-list-limit'].length === 4 && moment(validation.start_date).isBefore(validation.end_date)) {
			this.setState({ formValid: true });
		} else {
			this.setState({ formValid: false });
		}
	}

	createMotm = (values) => {
		let data = this.state.parking || {};
		values.map(item => {
			data = {
				...data,
				[item.name]: item.value
			}
			return null;
		});
		if (this.state.idMotm) {
				data.id = this.state.idMotm;
				this.props.updateMotm(data);
		} else {
			this.props.createMotm(data);
		}
		this.closeModal();
	}

	deleteMotm = () => {
		this.props.deleteMotm(this.state.idMotm);
		this.closeModal();
	}

	closeModal = () => {
		this.setState({
			typeModal: null,
			motm: {},
			idMotm: null,
			formValid: false,
			modalIsOpen: false
		});
	}

	render() {
		const { motmList } = this.props;
		const { typeModal, motm } = this.state;
		const modalTitle = typeModal + ' a game';
		const actionButtons = [{
			action: () => this.showModal('Create'),
			title: 'Create a new game',
			type: "Create"
		}];
		const formularValue = this.getFormular();
		return (
			<div styleName="container">
					<Search
						items={motmList}
						keys="matchName"
						buttons={actionButtons}
					/>
					<FormModal
						formularValue={formularValue}
						validateField={this.validateField}
						handleSubmit={typeModal === "Delete" ? this.deleteMotm : this.createMotm}
						element={motm}
						formValid={this.state.formValid}
						modalIsOpen={this.state.modalIsOpen}
						stylesModal="modalMotm"
						closeModal={this.closeModal}
						title={modalTitle}
					/>
					<ErrorForm />
					<div styleName="content-body">
						{	motmList && motmList.length > 0
							?
							<MotmTable
								data={motmList}
								onButtonClick={this.showModal}
							/>
							:
							<h2 styleName="empty-title">No games available</h2>
						}
					</div>
			</div>
		);
	}
}

const mapStateToProps = ({ motm: { motmList, matches, lineup, request_info} }) => ({
	motmList,
	matches,
	lineup,
	request_info
});

const mapDispatchToProps = dispatch => ({
	initMotms() {
		dispatch(motmAction.fetchMotms());
	},
	async initMatches() {
		dispatch(motmAction.fetchMatches());
	},
	async initLineup() {
		dispatch(motmAction.fetchLineup());
	},
	async createMotm(value) {
		await dispatch(motmAction.createMotm(value));
		dispatch(motmAction.fetchMotms());
	},
	async updateMotm(values) {
		await dispatch(motmAction.updateMotm(values));
		dispatch(motmAction.fetchMotms());
	},
	async deleteMotm(id) {
		await dispatch(motmAction.deleteMotm(id));
		dispatch(motmAction.fetchMotms());
	}
});

const ComponentCSS = CSSModules(ManOfTheMatch, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default connect(mapStateToProps, mapDispatchToProps)(ComponentCSS);
