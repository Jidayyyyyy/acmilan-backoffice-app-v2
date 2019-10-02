import React, { Component } from 'react';
import { connect } from 'react-redux';

import CSSModules from 'react-css-modules';

import { action as motmAction } from '../../Actions/manOfTheMatchActions';

import Search from '../common/search/Search';
import Modal from '../common/modal/Modal';
import MotmTable from './components/MotmTable';
import ErrorForm from '../common/error/Error';
import GameForm from './components/GameForm';
import Results from './components/Results';
import DeleteGameForm from './components/DeleteGameForm';

import styles from './ManOfTheMatch.css';

class ManOfTheMatch extends Component {
    state = {
        // searchTerm: '00',
        typeModal: null,
        motm: {},
        modalIsOpen: false,
    };

    componentDidMount() {
        this.props.initMotms();
        this.props.initMatches();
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

    getModal = () => {
        const { typeModal } = this.state;
        let modal;

        switch (typeModal) {
            case 'Delete':
                modal = (<DeleteGameForm onSubmit={this.deleteVoting} onHide={this.closeModal} />)
                break;
            case 'Results':
                modal = (<Results/>)
                break;
            case 'Create':
                modal = (<GameForm onSubmit={this.createVoting} onHide={this.closeModal} validate={this.validateForm}/>);
                break;
            case 'Edit':
                modal = (<GameForm onSubmit={this.createVoting} onHide={this.closeModal} isEdit={true} validate={this.validateForm}/>);
                break;
            default:
                break;
        }
        return modal;
    }

    createVoting = (values) => {
        if (this.state.motm.id) {
            values.id = this.state.motm.id;
            this.props.updateVoting(values);
        } else {
            this.props.createVoting(values);
        }
        this.closeModal();
    }

    deleteVoting = () => {
        this.props.deleteVoting(this.state.motm.id);
        this.closeModal();
    }

    getModalProps = () => {
        const { typeModal, motm } = this.state;
        const withCloseButton = typeModal === 'Results' ? true : false;
        let title, subTitle;

        switch (typeModal) {
            case 'Delete':
            case 'Edit': 
                title = typeModal + " a game";
                break;
            case 'Create': 
                title = typeModal + " a new game";
                break;
            case 'Results': 
                title = motm.matchName;
                subTitle = motm.total_votes + ' votes';
                break;
            default:
                break;
        }

        return {
            title,
            subTitle,
            withCloseButton,
        };
    }

    showModal = async (type, element) => {
        element && element.matchid && (await this.props.setMotm(element));
        if (type !== 'Create') {
            await this.setState({
                motm: element,
            });
        };
        await this.setState({
            modalIsOpen: true,
            typeModal: type
        });
    }

    closeModal = () => {
        this.setState({
            modalIsOpen: false,
            typeModal: null,
            motm: {},
        });
        this.props.resetMotm();
    }

    validateForm = (values, form) => {
        if(!values.match_id) {
            return { _error: 'Match should be selected' };
        }
        else if(!values.start_date) {
            return { _error: 'Start date should be selected' };
        }
        else if(!values.end_date) {
            return { _error: 'End date should be selected' };
        }
        else if (Array.isArray(values.players) && values.players.length > 4) {
            return { _error: 'Players number execed limit of 4' };
        }
        else return { };
    }

    render() {
        const { motmList } = this.props;
        const { modalIsOpen } = this.state;
        const { title, subTitle, withCloseButton } = this.getModalProps();
        const createButton = [{
            action: () => this.showModal('Create'),
            title: 'Create a new game',
            type: "Create"
        }];

        return (
            <div styleName="container">
                <Search
                    items={motmList}
                    keys="matchName"
                    buttons={createButton}
                />
                <Modal 
                    show={modalIsOpen} 
                    onHide={this.closeModal}
                    title={title}
                    subTitle={subTitle}
                    withCloseButton={withCloseButton}
                >
                    {this.getModal()}
                </Modal>
                <ErrorForm />
                <div styleName="content-body">
                    { motmList && motmList.length > 0 ?
                        <MotmTable
                            data={motmList}
                            onButtonClick={this.showModal}
                        /> :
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
        dispatch(motmAction.getVotings());
    },
    async initMatches() {
        dispatch(motmAction.getGames());
    },
    async initLineup(match_id) {
        await dispatch(motmAction.getPlayers(match_id));
    },
    setMotm(motm) {
        dispatch(motmAction.setMotm(motm));
    },
    resetMotm() {
        dispatch(motmAction.resetMotm());
    },
    async createVoting(value) {
        await dispatch(motmAction.createVoting(value));
        dispatch(motmAction.getVotings());
    },
    async updateVoting(values) {
        await dispatch(motmAction.updateVoting(values));
        dispatch(motmAction.getVotings());
    },
    async deleteVoting(id) {
        await dispatch(motmAction.deleteVoting(id));
        dispatch(motmAction.getVotings());
    }
});

const ComponentCSS = CSSModules(ManOfTheMatch, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default connect(mapStateToProps, mapDispatchToProps)(ComponentCSS);