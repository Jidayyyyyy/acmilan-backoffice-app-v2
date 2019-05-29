/*eslint-disable no-unused-vars*/
import React, { Component } from 'react';
import { connect } from 'react-redux';

import CSSModules from 'react-css-modules';

import { action } from '../../Actions/fotofanActions';

import Search from '../common/search/Search';
import ErrorForm from '../common/error/Error';
import FormModal from '../common/form_modal/FormModal';

import Category from './components/Category';

import styles from './Fotofan.css';

class Fotofan extends Component {
  constructor(props) {
    super(props);
    this.state = {
      modalIsOpenCategory: false,
      modalIsOpenSticker: false,
      category: {},
      sticker: {},
      typeModal: null,
      idSticker: null,
      idCategory: null,
      formValid: false,
      formular: {
        inputs: [],
        layoutButton: "",
        closeLibelle: "",
        showLibelle: true,
        isForm: "fotofan"
      }
    };
    this.openModalSticker = this.openModalSticker.bind(this);
    this.openModalCategory = this.openModalCategory.bind(this);
    this.closeModal = this.closeModal.bind(this);
    this.createCategory = this.createCategory.bind(this);
    this.editCategory = this.editCategory.bind(this);
    this.deleteCategory = this.deleteCategory.bind(this);
    this.createSticker = this.createSticker.bind(this);
    this.editSticker = this.editSticker.bind(this);
    this.deleteSticker = this.deleteSticker.bind(this);
    this.changeVisibility = this.changeVisibility.bind(this);
    this.validateField = this.validateField.bind(this);
    this.initSticker = this.initSticker.bind(this);
  }

  async componentDidMount() {
    await this.props.initCategories();
  }

  async openModalSticker(type, sticker) {
    await this.setState({
      formValid: false,
      modalIsOpenSticker: true,
      typeModal: type,
      sticker: {}
    });
    if (type !== 'Create') {
      this.initSticker(sticker);
    }
  }

  initSticker(sticker) {
    this.setState({
      sticker: sticker,
      idCategory: sticker.categoryId,
      idSticker: sticker.id
    });
  }

  openModalCategory(type, category) {
    this.setState({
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
      idCategory: category.id,
    });
  }

  closeModal() {
    this.setState({
      modalIsOpenCategory: false,
      modalIsOpenSticker: false
    });
  }

  async createCategory(data) {
    await this.props.createCategory(data[0].value);
    this.closeModal();
  }

  async editCategory(data) {
    await this.props.editCategory(this.state.idCategory, data[0].value);
    this.closeModal();
  }

  deleteCategory() {
    this.props.deleteCategory(this.state.idCategory);
    this.closeModal();
  }

  async createSticker(data) {
    let state;
    const ext = data[2].value ? '.' + data[2].value.split(';')[0].split('/')[1] : '';

    data.forEach(input => {
      if (input.value) {
        state = {
          ...state,
          [input.name]: input.value
        }
      } else if (input.type === 'select' && !input.value) {
        state = {
          ...state,
          [input.name]: input.options[0].id
        }
      }
    });

    await this.props.createSticker(state.categoryId, state.name, state.picture_url, ext);
    this.closeModal();
  }

  async editSticker(data) {
    let state;
    const ext = data[2].value ? '.' + data[2].value.split(';')[0].split('/')[1] : '';

    data.forEach(input => {
      state = {
        ...state,
        [input.name]: input.value
      }
    });

    await this.props.editSticker(state.categoryId, this.state.idSticker, state.name, state.picture_url, ext, state.is_active);
    this.closeModal();
  }

  async deleteSticker() {
    await this.props.deleteSticker(this.state.idSticker);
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

    if (this.state.modalIsOpenCategory && validation.name && validation.name !== '') {
      this.setState({ formValid: true });
    } else if (this.state.modalIsOpenSticker && validation.name && validation.name !== '' && validation.picture_url && validation.picture_url !== '') {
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
            }
          ]
        };
      }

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
            label: 'Category',
            type: 'select',
            name: 'categoryId',
            isMandatory: true,
            options: this.props.categories && this.props.categories.length > 0
            ? this.props.categories.map(category => { return { name: category.name, id: category.id }; }) : []
          },
          {
            label: 'File',
            type: 'file',
            name: 'picture_url',
            isMandatory: true
          }
        ],
      };
    }
  }

  changeVisibility(state) {
    const ext = false;
    
    this.props.editSticker(state.categoryId, state.id, state.name, state.picture_url, ext, !state.is_active);
  }

  render() {
    const createActionButtons = [{
      action: this.openModalCategory,
      title: 'Create a category',
      type: 'Create'
    }, {
      action: this.openModalSticker,
      title: 'Create a sticker',
      type: 'Create',
      disabled: this.props.categories && this.props.categories.length > 0 ? false : true
    }];
    const modalCategoryTitle = this.state.typeModal + " a category";
    const modalStickerTitle = this.state.typeModal + " a sticker";
    const formularCategoryValue = this.getFormular('Category');
    const formularStickerValue = this.getFormular('Sticker');
    let categories;

    if (this.props.categories && this.props.categories.length > 0) {
      categories = this.props.categories.map((category, i) => {
        return (
          <Category key={i} title={category.name} category={category} data={category.stickers} openModalCategory={this.openModalCategory} openModalSticker={this.openModalSticker} changeVisibility={this.changeVisibility} />
        );
      });
    }

    return (
      <div styleName="container">
        <Search keys={['name', 'stickers.name']} items={this.props.categories} buttons={createActionButtons} />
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
          formularValue={formularStickerValue}
          validateField={this.validateField}
          formValid={this.state.typeModal === 'Delete' ? true : this.state.formValid}
          handleSubmit={this.state.typeModal === "Delete" ? this.deleteSticker : this.state.typeModal === "Edit" ? this.editSticker : this.createSticker}
          element={this.state.sticker}
          modalIsOpen={this.state.modalIsOpenSticker}
          closeModal={this.closeModal}
          title={modalStickerTitle}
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

const mapStateToProps = ({ fotofan }) => {
  return {
    categories: fotofan.categoryList,
    request_info: fotofan.request_info
  };
};

const mapDispatchToProps = dispatch => ({
  initCategories() {
    dispatch(action.fetchCategories());
  },
  async createCategory(name) {
    await dispatch(action.createCategory(name));
    await dispatch(action.fetchCategories());
  },
  async editCategory(categoryId, name) {
    await dispatch(action.editCategory(categoryId, name));
    await dispatch(action.fetchCategories());
  },
  async deleteCategory(id) {
    await dispatch(action.deleteCategory(id));
    await dispatch(action.fetchCategories());
  },
  async createSticker(categoryId, name, file, ext) {
    await dispatch(action.createSticker(categoryId, name, file, ext));
    await dispatch(action.fetchCategories());
  },
  async editSticker(categoryId, stickerId, name, file, ext, is_active) {
    await dispatch(action.editSticker(categoryId, stickerId, name, file, ext, is_active));
    await dispatch(action.fetchCategories());
  },
  async deleteSticker(categoryId, stickerId) {
    await dispatch(action.deleteSticker(categoryId, stickerId));
    await dispatch(action.fetchCategories());
  }
});

const ComponentCSS = CSSModules(Fotofan, styles, { allowMultiple: true, handleNotFoundStyleName: 'log' });

export default connect(mapStateToProps, mapDispatchToProps)(ComponentCSS);