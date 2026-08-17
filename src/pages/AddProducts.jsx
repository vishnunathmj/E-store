import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addProductAPI } from '../services/apiServices';
import ProductForm from '../components/ProductForm';
import { FaExclamationTriangle } from 'react-icons/fa';

function AddProducts() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    setError(null);
    try {
      const newProduct = {
        ...formData,
        sales: 0
      };
      await addProductAPI(newProduct);
      navigate('/products');
    } catch (err) {
      console.error('Error creating product:', err);
      setError('Failed to save the new product to the database. Please try again.');
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/products');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="mb-4 border-bottom pb-2">
        <h1 className="fw-bold mb-0">ADD NEW PRODUCT</h1>
        <p className="text-muted mb-0">Fill in the fields below to create a new inventory item.</p>
      </div>

      {error && (
        <div className="alert alert-danger d-flex align-items-center fw-bold" role="alert">
          <FaExclamationTriangle className="me-2" /> {error}
        </div>
      )}

      {submitting ? (
        <div className="d-flex flex-column align-items-center justify-content-center p-5 bg-white" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
          <div className="spinner-border mb-3" style={{ color: '#dc3545' }} role="status">
            <span className="visually-hidden">Saving...</span>
          </div>
          <strong className="fs-5">Saving product to database...</strong>
        </div>
      ) : (
        <ProductForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitLabel="Create Product"
        />
      )}
    </div>
  );
}

export default AddProducts;
