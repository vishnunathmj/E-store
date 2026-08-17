import React, { useState, useEffect } from 'react';
import { FaSave, FaUndo, FaArrowLeft } from 'react-icons/fa';

const defaultFormValues = {
  name: '',
  category: '',
  price: '',
  stock: '',
  rating: '',
  image: ''
};

function ProductForm({ initialValues, onSubmit, onCancel, submitLabel = 'Submit' }) {
  const [formData, setFormData] = useState(defaultFormValues);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setFormData({
        name: initialValues.name || '',
        category: initialValues.category || '',
        price: initialValues.price !== undefined ? initialValues.price.toString() : '',
        stock: initialValues.stock !== undefined ? initialValues.stock.toString() : '',
        rating: initialValues.rating !== undefined ? initialValues.rating.toString() : '',
        image: initialValues.image || ''
      });
    }
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required.';
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required.';
    }

    if (formData.price === '') {
      newErrors.price = 'Price is required.';
    } else {
      const priceNum = Number(formData.price);
      if (isNaN(priceNum) || priceNum <= 0) {
        newErrors.price = 'Price must be a number greater than 0.';
      }
    }

    if (formData.stock === '') {
      newErrors.stock = 'Stock quantity is required.';
    } else {
      const stockNum = Number(formData.stock);
      if (isNaN(stockNum) || stockNum < 0 || !Number.isInteger(stockNum)) {
        newErrors.stock = 'Stock must be an integer greater than or equal to 0.';
      }
    }

    if (formData.rating === '') {
      newErrors.rating = 'Rating is required.';
    } else {
      const ratingNum = Number(formData.rating);
      if (isNaN(ratingNum) || ratingNum < 0 || ratingNum > 5 || !Number.isInteger(ratingNum)) {
        newErrors.rating = 'Rating must be an integer between 0 and 5.';
      }
    }

    if (!formData.image.trim()) {
      newErrors.image = 'Image URL is required.';
    } else if (
      !formData.image.startsWith('http://') &&
      !formData.image.startsWith('https://') &&
      !formData.image.startsWith('/')
    ) {
      newErrors.image = 'Image URL must start with http://, https://, or /';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const formattedData = {
        name: formData.name.trim(),
        category: formData.category.trim(),
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock, 10),
        rating: parseInt(formData.rating, 10),
        image: formData.image.trim()
      };
      onSubmit(formattedData);
    }
  };

  const handleReset = () => {
    if (initialValues) {
      setFormData({
        name: initialValues.name || '',
        category: initialValues.category || '',
        price: initialValues.price !== undefined ? initialValues.price.toString() : '',
        stock: initialValues.stock !== undefined ? initialValues.stock.toString() : '',
        rating: initialValues.rating !== undefined ? initialValues.rating.toString() : '',
        image: initialValues.image || ''
      });
    } else {
      setFormData(defaultFormValues);
    }
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="card bg-white p-4" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
      <div className="row">
        <div className="col-12 mb-3">
          <label htmlFor="name" className="form-label fw-bold">Product Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <div className="invalid-feedback fw-bold">{errors.name}</div>}
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="category" className="form-label fw-bold">Category *</label>
          <input
            type="text"
            id="category"
            name="category"
            className={`form-control ${errors.category ? 'is-invalid' : ''}`}
            value={formData.category}
            onChange={handleChange}
            list="categories-list"
          />
          <datalist id="categories-list">
            <option value="Electronics" />
            <option value="Footwear" />
            <option value="Accessories" />
            <option value="Clothing" />
            <option value="Home & Kitchen" />
          </datalist>
          {errors.category && <div className="invalid-feedback fw-bold">{errors.category}</div>}
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="image" className="form-label fw-bold">Image URL *</label>
          <input
            type="text"
            id="image"
            name="image"
            className={`form-control ${errors.image ? 'is-invalid' : ''}`}
            value={formData.image}
            onChange={handleChange}
          />
          {errors.image && <div className="invalid-feedback fw-bold">{errors.image}</div>}
        </div>

        <div className="col-md-4 mb-3">
          <label htmlFor="price" className="form-label fw-bold">Price (₹) *</label>
          <input
            type="number"
            id="price"
            name="price"
            min="0"
            step="0.01"
            className={`form-control ${errors.price ? 'is-invalid' : ''}`}
            value={formData.price}
            onChange={handleChange}
          />
          {errors.price && <div className="invalid-feedback fw-bold">{errors.price}</div>}
        </div>

        <div className="col-md-4 mb-3">
          <label htmlFor="stock" className="form-label fw-bold">Stock Quantity *</label>
          <input
            type="number"
            id="stock"
            name="stock"
            min="0"
            step="1"
            className={`form-control ${errors.stock ? 'is-invalid' : ''}`}
            value={formData.stock}
            onChange={handleChange}
          />
          {errors.stock && <div className="invalid-feedback fw-bold">{errors.stock}</div>}
        </div>

        <div className="col-md-4 mb-3">
          <label htmlFor="rating" className="form-label fw-bold">Rating (0 - 5) *</label>
          <input
            type="number"
            id="rating"
            name="rating"
            min="0"
            max="5"
            step="1"
            className={`form-control ${errors.rating ? 'is-invalid' : ''}`}
            value={formData.rating}
            onChange={handleChange}
          />
          {errors.rating && <div className="invalid-feedback fw-bold">{errors.rating}</div>}
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2 justify-content-end mt-4 pt-3 border-top">
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-outline-dark d-flex align-items-center"
        >
          <FaArrowLeft className="me-2" /> Cancel
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="btn btn-dark d-flex align-items-center"
        >
          <FaUndo className="me-2" /> Reset
        </button>
        <button
          type="submit"
          className="btn btn-danger d-flex align-items-center"
        >
          <FaSave className="me-2" /> {submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
