import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductByIdAPI, editProductAPI } from '../services/apiServices';
import ProductForm from '../components/ProductForm';
import { FaExclamationTriangle, FaArrowLeft } from 'react-icons/fa';

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await getProductByIdAPI(id);
        setProduct(res.data);
      } catch (err) {
        console.error('Error fetching product for edit:', err);
        setError('Failed to load product details. The item may have been deleted or the server is offline.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const updatedProduct = {
        ...formData,
        sales: product.sales || 0
      };
      await editProductAPI(id, updatedProduct);
      navigate('/products');
    } catch (err) {
      console.error('Error updating product:', err);
      setSubmitError('Failed to save changes to the database. Please try again.');
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/products');
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5" style={{ minHeight: '400px' }}>
        <div className="spinner-border" role="status" style={{ width: '3rem', height: '3rem', color: '#dc3545' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="card p-4 text-center bg-white my-4" style={{ border: '1px solid #dee2e6', borderRadius: '4px', maxWidth: '800px', margin: '0 auto' }}>
        <FaExclamationTriangle style={{ color: '#dc3545' }} className="mb-3" size={48} />
        <h4 className="fw-bold">Product Load Error</h4>
        <p className="text-muted mb-4">{error}</p>
        <button onClick={handleCancel} className="btn btn-dark">
          <FaArrowLeft className="me-2" /> Back to Products
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="mb-4 border-bottom pb-2">
        <h1 className="fw-bold mb-0">EDIT PRODUCT: <span style={{ color: '#dc3545' }}>{product.name}</span></h1>
        <p className="text-muted mb-0">Modify the fields below to update the inventory record.</p>
      </div>

      {submitError && (
        <div className="alert alert-danger d-flex align-items-center fw-bold" role="alert">
          <FaExclamationTriangle className="me-2" /> {submitError}
        </div>
      )}

      {submitting ? (
        <div className="d-flex flex-column align-items-center justify-content-center p-5 bg-white" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
          <div className="spinner-border mb-3" style={{ color: '#dc3545' }} role="status">
            <span className="visually-hidden">Saving...</span>
          </div>
          <strong className="fs-5">Saving changes to database...</strong>
        </div>
      ) : (
        <ProductForm
          initialValues={product}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitLabel="Save Changes"
        />
      )}
    </div>
  );
}

export default EditProduct;
