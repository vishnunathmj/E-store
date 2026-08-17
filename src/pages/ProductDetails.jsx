import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductByIdAPI, deleteProductAPI, editProductAPI, createOrderAPI, getAllOrdersAPI } from '../services/apiServices';
import { FaArrowLeft, FaEdit, FaTrash, FaStar, FaRegStar, FaExclamationTriangle, FaTimes, FaShoppingBag } from 'react-icons/fa';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [purchaseForm, setPurchaseForm] = useState({ name: '', address: '', payment: 'Online' });
  const [purchaseErrors, setPurchaseErrors] = useState({});
  const [purchaseSubmitting, setPurchaseSubmitting] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProductByIdAPI(id);
        setProduct(res.data);
      } catch (err) {
        console.error('Error fetching product details:', err);
      }
    };
    fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    try {
      await deleteProductAPI(id);
      navigate('/products');
    } catch (err) {
      alert('Could not delete product. Please try again.');
      console.error(err);
    }
  };

  const handlePurchaseSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!purchaseForm.name.trim()) newErrors.name = 'Customer Name is required';
    if (!purchaseForm.address.trim()) newErrors.address = 'Shipping Address is required';
    
    if (Object.keys(newErrors).length > 0) {
      setPurchaseErrors(newErrors);
      return;
    }

    setPurchaseSubmitting(true);
    try {
      const ordersRes = await getAllOrdersAPI();
      const existingOrders = ordersRes.data || [];
      const numericIds = existingOrders.map(o => parseInt(o.id, 10)).filter(id => !isNaN(id));
      const nextId = numericIds.length > 0 ? Math.max(...numericIds) + 1 : 1;

      const orderDetails = {
        id: String(nextId),
        name: purchaseForm.name.trim(),
        address: purchaseForm.address.trim(),
        payment: purchaseForm.payment,
        product: product.name,
        price: product.price,
        date: new Date().toISOString().split('T')[0]
      };

      await createOrderAPI(orderDetails);

      const updatedProduct = {
        ...product,
        stock: Math.max(0, product.stock - 1),
        sales: (product.sales || 0) + 1
      };
      await editProductAPI(id, updatedProduct);

      alert('Order placed successfully!');
      setShowPurchaseModal(false);
      setPurchaseForm({ name: '', address: '', payment: 'Online' });
      setProduct(updatedProduct);
    } catch (err) {
      alert('Failed to place order. Please try again.');
      console.error(err);
    } finally {
      setPurchaseSubmitting(false);
    }
  };

  const renderStars = (rate) => {
    if (rate === undefined) return null;
    const stars = [];
    const roundedRate = Math.round(rate);
    for (let i = 1; i <= 5; i++) {
      if (i <= roundedRate) {
        stars.push(<FaStar key={i} className="star-rating" />);
      } else {
        stars.push(<FaRegStar key={i} className="star-rating" />);
      }
    }
    return stars;
  };

  if (!product) return null;

  const { name, category, price, stock, rating, image, sales } = product;
  const isOutOfStock = stock <= 0;

  return (
    <div>
      <div className="mb-4">
        <Link to="/products" className="btn btn-outline-dark py-2 d-inline-flex align-items-center">
          <FaArrowLeft className="me-2" /> Back to Products
        </Link>
      </div>

      <div className="card bg-white p-4" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
        <div className="row g-5">
          <div className="col-12 col-md-5">
            <div className="border bg-light p-3 text-center" style={{ border: '1px solid #dee2e6', borderRadius: '4px', height: '350px' }}>
              <img
                src={image || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop&q=60'}
                alt={name}
                className="img-fluid h-100 object-fit-contain"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop&q=60';
                }}
              />
            </div>
          </div>

          <div className="col-12 col-md-7 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                <span className="badge bg-secondary text-uppercase py-2 px-3 fs-7">{category}</span>
                <span className="badge py-2 px-3 fw-bold fs-7" style={isOutOfStock ? { backgroundColor: '#f8d7da', color: '#842029', border: '1px solid #f5c2c7', borderRadius: '4px' } : { backgroundColor: '#d1e7dd', color: '#0f5132', border: '1px solid #badbcc', borderRadius: '4px' }}>
                  {isOutOfStock ? 'OUT OF STOCK' : 'IN STOCK'}
                </span>
              </div>

              <h2 className="fw-bold mb-3">{name}</h2>

              <div className="d-flex align-items-center mb-4">
                <div className="me-2 fs-5">{renderStars(rating)}</div>
                <span className="fw-bold text-muted fs-6">
                  {Math.round(rating)} / 5 Rating
                </span>
              </div>

              <hr className="my-4" style={{ opacity: 0.15 }} />

              <div className="mb-4">
                <span className="text-muted small uppercase fw-bold d-block">Selling Price</span>
                <h1 className="fw-bold display-5 mb-0" style={{ color: '#dc3545' }}>₹{price.toLocaleString('en-IN')}</h1>
              </div>

              <div className="row g-3 mb-4">
                <div className="col-6 col-sm-4">
                  <div className="p-2 text-center bg-light" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
                    <span className="small text-muted d-block uppercase fw-bold">Stock Count</span>
                    <strong className="fs-5">{stock} units</strong>
                  </div>
                </div>
                <div className="col-6 col-sm-4">
                  <div className="p-2 text-center bg-light" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
                    <span className="small text-muted d-block uppercase fw-bold">Total Sales</span>
                    <strong className="fs-5" style={{ color: '#dc3545' }}>{sales || 0} sold</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2 border-top pt-4 mt-4">
              <button
                onClick={() => setShowPurchaseModal(true)}
                disabled={isOutOfStock}
                className="btn btn-danger d-flex align-items-center"
              >
                <FaShoppingBag className="me-2" /> Purchase Product
              </button>
              <Link to={`/products/edit/${id}`} className="btn btn-dark d-flex align-items-center">
                <FaEdit className="me-2" /> Edit Product Details
              </Link>
              <button
                onClick={() => setShowDeleteModal(true)}
                className="btn btn-outline-danger d-flex align-items-center"
              >
                <FaTrash className="me-2" /> Delete Product
              </button>
            </div>
          </div>
        </div>
      </div>

      {showPurchaseModal && (
        <>
          <div className="modal-backdrop show" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
          <div className="modal show d-block" tabIndex="-1" role="dialog" style={{ top: '10%' }}>
            <div className="modal-dialog" role="document">
              <form onSubmit={handlePurchaseSubmit} className="modal-content" style={{ border: '1px solid rgba(0,0,0,0.2)', borderRadius: '4px', backgroundColor: '#ffffff' }}>
                <div className="modal-header d-flex justify-content-between align-items-center" style={{ borderBottom: '1px solid #dee2e6', backgroundColor: '#f8f9fa', color: '#212529', padding: '15px' }}>
                  <h5 className="modal-title fw-bold">PLACE ORDER</h5>
                  <button 
                    type="button" 
                    className="btn btn-link text-dark p-0 border-0" 
                    onClick={() => setShowPurchaseModal(false)}
                  >
                    <FaTimes size={20} />
                  </button>
                </div>
                <div className="modal-body p-4 bg-white">
                  <div className="mb-3">
                    <label className="form-label fw-bold">Customer Name *</label>
                    <input 
                      type="text" 
                      className={`form-control ${purchaseErrors.name ? 'is-invalid' : ''}`}
                      value={purchaseForm.name}
                      onChange={(e) => {
                        setPurchaseForm({ ...purchaseForm, name: e.target.value });
                        if (purchaseErrors.name) setPurchaseErrors({ ...purchaseErrors, name: null });
                      }}
                    />
                    {purchaseErrors.name && <div className="invalid-feedback fw-bold">{purchaseErrors.name}</div>}
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Shipping Address *</label>
                    <textarea 
                      className={`form-control ${purchaseErrors.address ? 'is-invalid' : ''}`}
                      rows="3"
                      value={purchaseForm.address}
                      onChange={(e) => {
                        setPurchaseForm({ ...purchaseForm, address: e.target.value });
                        if (purchaseErrors.address) setPurchaseErrors({ ...purchaseErrors, address: null });
                      }}
                    ></textarea>
                    {purchaseErrors.address && <div className="invalid-feedback fw-bold">{purchaseErrors.address}</div>}
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Mode of Payment *</label>
                    <select 
                      className="form-select"
                      value={purchaseForm.payment}
                      onChange={(e) => setPurchaseForm({ ...purchaseForm, payment: e.target.value })}
                    >
                      <option value="Online">Online</option>
                      <option value="COD">COD</option>
                    </select>
                  </div>
                  <div className="p-3 bg-light" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
                    <span className="small text-muted fw-bold d-block uppercase">Product Purchased</span>
                    <strong>{name}</strong>
                    <span className="d-block mt-2 fw-bold" style={{ color: '#dc3545' }}>Total Amount: ₹{price.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <div className="modal-footer border-top-0 d-flex gap-2 justify-content-end p-3 bg-white">
                  <button
                    type="button"
                    className="btn btn-outline-dark"
                    onClick={() => setShowPurchaseModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-danger"
                    disabled={purchaseSubmitting}
                  >
                    {purchaseSubmitting ? 'Placing Order...' : 'Confirm Order'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}

      {showDeleteModal && (
        <>
          <div className="modal-backdrop show" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
          <div className="modal show d-block" tabIndex="-1" role="dialog" style={{ top: '20%' }}>
            <div className="modal-dialog" role="document">
              <div className="modal-content" style={{ border: '1px solid rgba(0,0,0,0.2)', borderRadius: '4px', backgroundColor: '#ffffff', overflow: 'hidden' }}>
                <div className="modal-header d-flex justify-content-between align-items-center" style={{ borderBottom: '1px solid #dee2e6', backgroundColor: '#f8f9fa', color: '#212529', padding: '15px' }}>
                  <h5 className="modal-title fw-bold">DELETE CONFIRMATION</h5>
                  <button 
                    type="button" 
                    className="btn btn-link text-dark p-0 border-0" 
                    onClick={() => setShowDeleteModal(false)}
                  >
                    <FaTimes size={20} />
                  </button>
                </div>
                <div className="modal-body p-4 bg-white">
                  <div className="d-flex align-items-center mb-3">
                    <FaExclamationTriangle className="text-danger me-3" size={28} />
                    <p className="mb-0 fw-bold fs-5">Confirm deletion of this product?</p>
                  </div>
                  <div className="p-3 bg-light mb-2" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
                    <span className="text-muted d-block small uppercase fw-bold">Product Name</span>
                    <strong>{name}</strong>
                  </div>
                  <p className="text-danger small fw-bold mb-0">This delete operation is irreversible.</p>
                </div>
                <div className="modal-footer border-top-0 d-flex gap-2 justify-content-end p-3 bg-white">
                  <button
                    type="button"
                    className="btn btn-outline-dark"
                    onClick={() => setShowDeleteModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={handleDelete}
                  >
                    Confirm Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ProductDetails;
