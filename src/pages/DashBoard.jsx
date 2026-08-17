import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getAllProductsAPI, getAllOrdersAPI } from '../services/apiServices';
import { FaBoxes, FaClipboardList, FaRupeeSign, FaExclamationTriangle, FaTrophy } from 'react-icons/fa';

function DashBoard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const fetchData = async () => {
    try {
      const [productsRes, ordersRes] = await Promise.all([
        getAllProductsAPI(),
        getAllOrdersAPI(),
      ]);
      setProducts(productsRes.data || []);
      setOrders(ordersRes.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const stats = useMemo(() => {
    const totalProducts = products.length;
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + (order.price || order.total || 0), 0);
    const outOfStockCount = products.filter(p => p.stock <= 0).length;
    const topRatedProducts = [...products]
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 5);

    return {
      totalProducts,
      totalOrders,
      totalRevenue,
      outOfStockCount,
      topRatedProducts,
    };
  }, [products, orders]);

  return (
    <div>
      <div className="mb-4 border-bottom pb-2">
        <h1 className="fw-bold mb-0">STORE OVERVIEW</h1>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="card h-100 bg-white p-3" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="text-uppercase text-muted small fw-bold">Total Products</span>
                <h2 className="fw-bold mb-0 mt-1">{stats.totalProducts}</h2>
              </div>
              <div className="bg-dark text-white p-3" style={{ borderRadius: '4px' }}>
                <FaBoxes size={24} />
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-3">
          <div className="card h-100 bg-white p-3" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="text-uppercase text-muted small fw-bold">Total Orders</span>
                <h2 className="fw-bold mb-0 mt-1">{stats.totalOrders}</h2>
              </div>
              <div className="bg-dark text-white p-3" style={{ borderRadius: '4px' }}>
                <FaClipboardList size={24} />
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-3">
          <div className="card h-100 bg-white p-3" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="text-uppercase text-muted small fw-bold">Total Revenue</span>
                <h2 className="fw-bold mb-0 mt-1" style={{ color: '#dc3545' }}>₹{stats.totalRevenue.toLocaleString('en-IN')}</h2>
              </div>
              <div className="text-white p-3" style={{ backgroundColor: '#dc3545', borderRadius: '4px' }}>
                <FaRupeeSign size={24} />
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-3">
          <div className="card h-100 bg-white p-3" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="text-uppercase text-muted small fw-bold">Out of Stock</span>
                <h2 className="fw-bold mb-0 mt-1" style={stats.outOfStockCount > 0 ? { color: '#dc3545' } : {}}>
                  {stats.outOfStockCount}
                </h2>
              </div>
              <div className="text-white p-3" style={{ backgroundColor: stats.outOfStockCount > 0 ? '#dc3545' : '#212529', borderRadius: '4px' }}>
                <FaExclamationTriangle size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12">
          <div className="card bg-white p-4" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
            <h5 className="fw-bold mb-4 text-uppercase border-bottom pb-2 d-flex align-items-center">
              <FaTrophy className="me-2" style={{ color: '#dc3545' }} /> Top Rated Products
            </h5>
            <div className="d-flex flex-column gap-3">
              {stats.topRatedProducts.map((product, index) => (
                <div key={product.id} className="d-flex align-items-center p-2 position-relative overflow-hidden" style={{ border: '1px solid #dee2e6', borderRadius: '4px', backgroundColor: '#f8f9fa' }}>
                  <span className="position-absolute top-0 start-0 bg-dark text-white px-2 py-0.5 fw-bold small" style={{ borderBottomRightRadius: '4px', fontSize: '0.75rem' }}>
                    #{index + 1}
                  </span>
                  <img
                    src={product.image || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=80&auto=format&fit=crop&q=60'}
                    alt={product.name}
                    className="img-thumbnail ms-3 me-3"
                    style={{ width: '50px', height: '50px', objectFit: 'cover', border: '1px solid #dee2e6', borderRadius: '4px' }}
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=80&auto=format&fit=crop&q=60';
                    }}
                  />
                  <div className="flex-grow-1 min-w-0">
                    <h6 className="fw-bold mb-0 text-truncate">
                      <Link to={`/products/${product.id}`} className="text-decoration-none text-dark">
                        {product.name}
                      </Link>
                    </h6>
                    <span className="badge bg-secondary text-uppercase small" style={{ fontSize: '0.7rem' }}>
                      {product.category}
                    </span>
                  </div>
                  <div className="text-end ps-2">
                    <span className="d-block fw-bold" style={{ color: '#dc3545' }}>₹{product.price.toLocaleString('en-IN')}</span>
                    <span className="small text-muted fw-bold">Rating: {product.rating || 0}/5</span>
                  </div>
                </div>
              ))}
              {stats.topRatedProducts.length === 0 && (
                <div className="text-center text-muted py-4">No products found.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashBoard;
