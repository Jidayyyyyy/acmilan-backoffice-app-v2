/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { connect } from 'react-redux';

import CSSModules from 'react-css-modules';

import { action } from '../../Actions/map_poisActions';
import { map_poisConstants } from '../../constants/map_poisConstants';

import Search from '../common/search/Search';
import ErrorForm from '../common/error/Error';
import FormModal from '../common/form_modal/FormModal';

import Category from './components/Category';

import styles from './MapPOIs.css';

class MapPOIs extends Component {
  constructor(props) {
    super(props);
    this.state = {
      modalIsOpenCategory: false,
      modalIsOpenPOI: false,
      category: {},
      poi: {},
      typeModal: null,
      idPOI: null,
      idCategory: null,
      formValid: false,
      formular: {
        inputs: [],
        layoutButton: "",
        closeLibelle: "",
        showLibelle: true,
        isForm: "map-poi"
      }
    };
    this.openModalPOI = this.openModalPOI.bind(this);
    this.openModalCategory = this.openModalCategory.bind(this);
    this.closeModal = this.closeModal.bind(this);
    this.createCategory = this.createCategory.bind(this);
    this.editCategory = this.editCategory.bind(this);
    this.deleteCategory = this.deleteCategory.bind(this);
    this.createPOI = this.createPOI.bind(this);
    this.editPOI = this.editPOI.bind(this);
    this.deletePOI = this.deletePOI.bind(this);
    this.validateField = this.validateField.bind(this);
    this.initPOI = this.initPOI.bind(this);
  }

  async componentDidMount() {
    await this.props.initCategories();
    await this.props.busStopsInfos();
  }

  async openModalPOI(type, poi) {
    await this.setState({
      formValid: false,
      modalIsOpenPOI: true,
      typeModal: type,
      poi: {}
    });
    if (type !== 'Create') {
      this.initPOI(poi);
    }
  }

  initPOI(poi) {
    this.setState({
      poi: poi,
      idCategory: poi.CatId,
      idPOI: poi.id
    });
  }

  async openModalCategory(type, category) {
    await this.setState({
      formValid: false,
      modalIsOpenCategory: true,
      typeModal: type,
      category: {}
    });
    if (type !== 'Create') {
      this.initCategory(category);
    }
  }

  initCategory(category) {
    this.setState({
      category: category,
      idCategory: category.id
    });
  }

  closeModal() {
    this.setState({
      modalIsOpenCategory: false,
      modalIsOpenPOI: false
    });
  }

  async createCategory(data) {
    const ext = '.' + data[2].value.split(';')[0].split('/')[1];

    await this.props.createCategory(data[0].value, data[1].value, data[2].value, ext);
    this.closeModal();
  }

  async editCategory(data) {
    const ext = '.' + data[2].value.split(';')[0].split('/')[1];

    await this.props.editCategory(this.state.idCategory, data[0].value, data[1].value, data[2].value, ext);
    this.closeModal();
  }

  deleteCategory() {
    this.props.deleteCategory(this.state.idCategory);
    this.closeModal();
  }

  getStopId(input) {
    let stop_id = null;

    input.options.forEach(opt => {
      if (opt.id.toString() === input.value) {
        stop_id = opt.stop_id;
      }
    });

    return stop_id;
  }

  async createPOI(data) {
    let state;

    data.forEach(input => {
      if (input.value) {
        state = {
          ...state,
          [input.name]: input.name === 'stop_id' ? this.getStopId(input) : input.value
        }
      } else if (input.type === 'select' && !input.value) {
        state = {
          ...state,
          [input.name]: input.options[0].id
        }
      }
    });

    if (!/^-?\d+(?:[.,]\d*?)?$/.test(state.latitude) && !/^-?\d+(?:[.,]\d*?)?$/.test(state.longitude)) {
      this.setState({
        formValid: false
      });
    }
    const stop_id = state.stop_id || null;
    const is_bus_stop = stop_id ? true : false;

    await this.props.createPOI(parseInt(state.CatId, 10), state.title, state.description, state.image, state.level, state.bay, state.latitude, state.longitude, stop_id, is_bus_stop);
    this.closeModal();
  }

  async editPOI(data) {
    let state;

    data.forEach(input => {
      state = {
        ...state,
        [input.name]: input.name === 'stop_id' ? this.getStopId(input) : input.value
      }
    });

    if (!/^-?\d+(?:[.,]\d*?)?$/.test(state.latitude) && !/^-?\d+(?:[.,]\d*?)?$/.test(state.longitude)) {
      this.setState({
        formValid: false
      });
    }
    const stop_id = state.stop_id || null;
    const is_bus_stop = stop_id ? true : false;

    await this.props.editPOI(this.state.idCategory, this.state.idPOI, parseInt(state.CatId, 10), state.title, state.description, state.image, state.level, state.bay, state.latitude, state.longitude, stop_id, is_bus_stop);
    this.closeModal();
  }

  async deletePOI() {
    await this.props.deletePOI(this.state.idCategory, this.state.idPOI);
    this.closeModal();
  }

  validateField(inputValues) {
    let validation;
    inputValues.forEach(item => {
      validation = {
        ...validation,
        [item.name]: item.value
      }
    });
    if (this.state.modalIsOpenCategory && validation.name && validation.name !== '' && validation.color && validation.color !== '' && validation.picto && validation.picto !== '') {
      this.setState({ formValid: true });
    } else if (this.state.modalIsOpenPOI && validation.title && validation.title !== '' && validation.image && validation.image !== '' && validation.latitude && validation.latitude !== '' && validation.longitude && validation.longitude !== '' && validation.description && validation.description !== '') {
      this.setState({ formValid: true });
    } else {
      this.setState({
        formValid: false
      });
    }
  }

  getFormular(elementType) {
    if (this.state.typeModal === 'Delete') {
      return {
        ...this.state.formular,
        layoutButton: "Delete",
        closeLibelle: "Cancel"
      };
    } else {
      if (elementType === 'Category') {
        return {
          ...this.state.formular,
          inputs: [
            {
              label: 'Name',
              type: 'text',
              name: 'name',
              isMandatory: true
            },
            {
              label: 'Color',
              type: 'text',
              name: 'color',
              isMandatory: true
            },
            {
              label: 'Picto',
              type: 'file',
              name: 'picto',
              isMandatory: true,
              isLarge: true
            },
          ]
        };
      }

      return {
        ...this.state.formular,
        inputs: [
          {
            label: 'Name',
            type: 'text',
            name: 'title',
            isMandatory: true
          },
          {
            label: 'Image URL link',
            type: 'text',
            name: 'image',
            isMandatory: true
          },
          {
            label: 'Category',
            type: 'select',
            name: 'CatId',
            isMandatory: true,
            options: this.props.categories && this.props.categories.length > 0
            ? this.props.categories.map(category => { return { name: category.name, id: category.id }; }) : []
          },
          {
            label: 'Level',
            type: 'select',
            name: 'level',
            isSmall: true,
            options: map_poisConstants.levels
          },
          {
            label: 'Bay',
            type: 'select',
            name: 'bay',
            isSmall: true,
            options: map_poisConstants.bays
          },
          {
            label: 'Bus Stop',
            type: 'select',
            name: 'stop_id',
            isLarge: true,
            options: this.props.bus_info ? this.props.bus_info : []
          },
          {
            label: 'Latitude',
            type: 'text',
            name: 'latitude',
            isMandatory: true
          },
          {
            label: 'Longitude',
            type: 'text',
            name: 'longitude',
            isMandatory: true
          },
          {
            label: 'Description',
            type: 'textarea',
            name: 'description',
            isMandatory: true,
            isLarge: true
          }
        ],
      };
    }
  }

  render() {
    const createActionButtons = [{
      action: this.openModalCategory,
      title: 'Create a category',
      type: 'Create'
    }, {
      action: this.openModalPOI,
      title: 'Create a POI',
      type: 'Create',
      disabled: this.props.categories && this.props.categories.length > 0 ? false : true
    }];
    const modalCategoryTitle = this.state.typeModal + " a category";
    const modalPOITitle = this.state.typeModal + " a POI";
    const formularCategoryValue = this.getFormular('Category');
    const formularPOIValue = this.getFormular('POI');
    let categories;

    if (this.props.categories && this.props.categories.length > 0) {
      categories = this.props.categories.map((category, i) => {
        return (
          <Category key={i} title={category.name} data={category.Pois} category={category} openModalCategory={this.openModalCategory} openModalPOI={this.openModalPOI} />
        );
      });
    }

    return (
      <div styleName="container">
        <Search keys={['name', 'Pois.title']} items={this.props.categories} buttons={createActionButtons} />
        <FormModal
          formularValue={formularCategoryValue}
          validateField={this.validateField}
          formValid={this.state.typeModal === 'Delete' ? true : this.state.formValid}
          handleSubmit={this.state.typeModal === 'Delete' ? this.deleteCategory : this.state.typeModal === "Edit" ? this.editCategory : this.createCategory}
          element={this.state.category}
          modalIsOpen={this.state.modalIsOpenCategory}
          closeModal={this.closeModal}
          title={modalCategoryTitle}
        />
        <FormModal
          formularValue={formularPOIValue}
          validateField={this.validateField}
          formValid={this.state.typeModal === 'Delete' ? true : this.state.formValid}
          handleSubmit={this.state.typeModal === "Delete" ? this.deletePOI : this.state.typeModal === "Edit" ? this.editPOI : this.createPOI}
          element={this.state.poi}
          modalIsOpen={this.state.modalIsOpenPOI}
          closeModal={this.closeModal}
          title={modalPOITitle}
        />
        <ErrorForm />
        <div styleName="content-body">
          { categories && categories.length > 0
            ?
            categories
            :
            <h2 styleName="empty-title">No categories available</h2>
          }
        </div>
      </div>
    );
  }
}

const mapStateToProps = ({ map_pois }) => {
  return {
    categories: map_pois.categoryList,
    request_info: map_pois.request_info,
    bus_info: map_pois.bus_info
  };
};

const mapDispatchToProps = dispatch => ({
  initCategories() {
    dispatch(action.fetchCategories());
  },
  busStopsInfos() {
    dispatch(action.getBusStopsInfos());
  },
  async createCategory(name, color, picto, ext) {
    await dispatch(action.createCategory(name, color, picto, ext));
    await dispatch(action.fetchCategories());
  },
  async editCategory(id, name, color, picto, ext) {
    await dispatch(action.editCategory(id, name, color, picto, ext));
    await dispatch(action.fetchCategories());
  },
  deleteCategory(id) {
    dispatch(action.deleteCategory(id));
  },
  async createPOI(categoryId, title, description, image, level, bay, latitude, longitude, stop_id, is_bus_stop) {
    await dispatch(action.createPOI(categoryId, title, description, image, level, bay, latitude, longitude, stop_id, is_bus_stop));
    await dispatch(action.fetchCategories());
  },
  async editPOI(categoryId, poiId, catId, title, description, image, level, bay, latitude, longitude, stop_id, is_bus_stop) {
    await dispatch(action.editPOI(categoryId, poiId, catId, title, description, image, level, bay, latitude, longitude, stop_id, is_bus_stop));
    await dispatch(action.fetchCategories());
  },
  async deletePOI(categoryId, poiId) {
    await dispatch(action.deletePOI(categoryId, poiId));
    await dispatch(action.fetchCategories());
  }
});

const ComponentCSS = CSSModules(MapPOIs, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default connect(mapStateToProps, mapDispatchToProps)(ComponentCSS);
