import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getAllOrdersAPI, getAllProductsAPI } from '../services/apiServices';
import { FaCalendarAlt, FaUser, FaClipboardList, FaRupeeSign, FaTimes } from 'react-icons/fa';

function Order() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('All');
  const [sortField, setSortField] = useState('Default');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchData = async () => {
    try {
      const [ordersRes, productsRes] = await Promise.all([
        getAllOrdersAPI(),
        getAllProductsAPI()
      ]);

      setOrders(ordersRes.data || []);
      setProducts(productsRes.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const processedOrders = useMemo(() => {
    let result = [...orders];

    // Search by CUSTOMER NAME ONLY
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();

      result = result.filter(
        (order) =>
          order.name &&
          order.name.toLowerCase().includes(q)
      );
    }

    // Payment filter
    if (paymentFilter !== 'All') {
      result = result.filter(
        (order) => order.payment === paymentFilter
      );
    }

    // Price sorting
    if (sortField === 'price-desc') {
      result.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (sortField === 'price-asc') {
      result.sort((a, b) => (a.price || 0) - (b.price || 0));
    }

    return result;
  }, [orders, searchQuery, paymentFilter, sortField]);

  const totalAmount = useMemo(() => {
    return processedOrders.reduce(
      (sum, order) => sum + (order.price || 0),
      0
    );
  }, [processedOrders]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setPaymentFilter('All');
    setSortField('date-desc');
  };

  const findProductIdByName = (productName) => {
    if (!productName) return null;

    const pLower = productName.toLowerCase();

    const matched = products.find(
      (p) => p.name.toLowerCase() === pLower
    );

    return matched ? matched.id : null;
  };

  const renderProductLink = (productName) => {
    const matchedId = findProductIdByName(productName);

    if (matchedId) {
      return (
        <Link
          to={`/products/${matchedId}`}
          className="text-decoration-none text-dark fw-bold"
        >
          {productName}
        </Link>
      );
    }

    return <span className="fw-bold">{productName}</span>;
  };

  return (
    <div>

      {/* Page Header */}
      <div className="mb-4 border-bottom pb-2">
        <h1 className="fw-bold mb-0">MANAGE ORDERS</h1>
      </div>

      {/* Summary Cards */}
      <div className="row g-4 mb-4">

        {/* Orders Volume */}
        <div className="col-12 col-md-6 col-lg-4">
          <div
            className="card bg-white p-3"
            style={{
              border: '1px solid #dee2e6',
              borderRadius: '4px'
            }}
          >
            <div className="d-flex justify-content-between align-items-center">

              <div>
                <span className="text-uppercase text-muted small fw-bold">
                  Orders Volume
                </span>

                <h3 className="fw-bold mb-0 mt-1">
                  {processedOrders.length} orders
                </h3>
              </div>

              <div
                className="bg-dark text-white p-3"
                style={{ borderRadius: '4px' }}
              >
                <FaClipboardList size={20} />
              </div>

            </div>
          </div>
        </div>

        {/* Total Order Value */}
        <div className="col-12 col-md-6 col-lg-8">
          <div
            className="card bg-white p-3"
            style={{
              border: '1px solid #dee2e6',
              borderRadius: '4px'
            }}
          >
            <div className="d-flex justify-content-between align-items-center">

              <div>
                <span className="text-uppercase text-muted small fw-bold">
                  Total Order Value
                </span>

                <h3
                  className="fw-bold mb-0 mt-1"
                  style={{ color: '#dc3545' }}
                >
                  ₹{totalAmount.toLocaleString('en-IN')}
                </h3>
              </div>

              <div
                className="text-white p-3"
                style={{
                  backgroundColor: '#dc3545',
                  borderRadius: '4px'
                }}
              >
                <FaRupeeSign size={20} />
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Filters */}
      <div
        className="card p-3 bg-white mb-4"
        style={{
          border: '1px solid #dee2e6',
          borderRadius: '4px'
        }}
      >
        <div className="row g-3 align-items-center">

          {/* Customer Name Search */}
          <div className="col-12 col-md-4">
            <input
              type="text"
              className="form-control"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by customer name"
            />
          </div>

          {/* Payment Filter */}
          <div className="col-6 col-md-3">
            <select
              className="form-select"
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              aria-label="Filter orders by Payment Method"
            >
              <option value="All">All Payment Options</option>
              <option value="Online">Online</option>
              <option value="COD">COD</option>
            </select>
          </div>

          {/* Sort */}
          <div className="col-6 col-md-3">
            <select
              className="form-select"
              value={sortField}
              onChange={(e) => setSortField(e.target.value)}
              aria-label="Sort orders"
            >
              <option value="Default">Default Sort</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="price-asc">Price: Low to High</option>
            </select>
          </div>

          {/* Reset */}
          <div className="col-12 col-md-2">
            <button
              onClick={handleResetFilters}
              className="btn btn-outline-dark w-100 px-1 py-2 text-center"
              title="Reset Filters"
            >
              Reset
            </button>
          </div>

        </div>
      </div>

      {/* Orders Table */}
      {processedOrders.length === 0 ? (

        <div
          className="card p-5 bg-white text-center"
          style={{
            border: '1px solid #dee2e6',
            borderRadius: '4px'
          }}
        >
          <p className="text-muted mb-0 fw-bold">
            No orders found matching your criteria.
          </p>

          <button
            onClick={handleResetFilters}
            className="btn btn-danger mt-3"
          >
            Clear Filters
          </button>
        </div>

      ) : (

        <div
          className="card bg-white p-2"
          style={{
            border: '1px solid #dee2e6',
            borderRadius: '4px'
          }}
        >
          <div className="table-responsive">

            <table
              className="table table-hover align-middle bg-white mb-0"
              style={{ border: '1px solid #dee2e6' }}
            >

              <thead>
                <tr>
                  <th style={{ width: '100px' }}>Order ID</th>
                  <th>Date</th>
                  <th>Customer Name</th>
                  <th>Product Purchased</th>
                  <th>Payment Option</th>
                  <th className="text-end">Price</th>
                  <th
                    className="text-center"
                    style={{ width: '120px' }}
                  >
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {processedOrders.map((order) => {

                  const {
                    id,
                    name,
                    date,
                    product,
                    payment,
                    price
                  } = order;

                  return (
                    <tr key={id}>

                      <td className="fw-bold">
                        #{id}
                      </td>

                      <td>
                        <span className="d-flex align-items-center">
                          <FaCalendarAlt
                            className="text-muted me-2"
                            size={12}
                          />
                          {date}
                        </span>
                      </td>

                      <td className="fw-bold">
                        <span className="d-flex align-items-center">
                          <FaUser
                            className="text-muted me-2"
                            size={12}
                          />
                          {name}
                        </span>
                      </td>

                      <td>
                        {renderProductLink(product)}
                      </td>

                      <td>
                        <span
                          className="badge bg-secondary text-uppercase py-1 px-2 fw-bold"
                          style={{
                            fontSize: '0.75rem',
                            borderRadius: '4px'
                          }}
                        >
                          {payment}
                        </span>
                      </td>

                      <td
                        className="text-end fw-bold"
                        style={{ color: '#dc3545' }}
                      >
                        ₹{(price || 0).toLocaleString('en-IN')}
                      </td>

                      <td className="text-center">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="btn btn-sm btn-dark p-1 px-2"
                          title="View Details"
                        >
                          Details
                        </button>
                      </td>

                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder !== null && (
        <>
          <div
            className="modal-backdrop show"
            style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
          ></div>

          <div
            className="modal show d-block"
            tabIndex="-1"
            role="dialog"
            style={{ top: '15%' }}
          >
            <div
              className="modal-dialog modal-dialog-centered"
              role="document"
            >

              <div
                className="modal-content"
                style={{
                  border: '1px solid rgba(0,0,0,0.2)',
                  borderRadius: '4px',
                  backgroundColor: '#ffffff',
                  overflow: 'hidden'
                }}
              >

                {/* Modal Header */}
                <div
                  className="modal-header d-flex justify-content-between align-items-center"
                  style={{
                    borderBottom: '1px solid #dee2e6',
                    backgroundColor: '#f8f9fa',
                    color: '#212529',
                    padding: '15px'
                  }}
                >
                  <h5 className="modal-title fw-bold">
                    ORDER DETAILS: #{selectedOrder.id}
                  </h5>

                  <button
                    type="button"
                    className="btn btn-link text-dark p-0 border-0"
                    onClick={() => setSelectedOrder(null)}
                  >
                    <FaTimes size={20} />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="modal-body p-4 bg-white">

                  <div className="row g-3 mb-4">

                    <div className="col-12 col-sm-6">
                      <span className="text-muted d-block small uppercase fw-bold">
                        Customer Name
                      </span>

                      <strong className="fs-6 text-dark">
                        {selectedOrder.name}
                      </strong>
                    </div>

                    <div className="col-12 col-sm-6">
                      <span className="text-muted d-block small uppercase fw-bold">
                        Order Date
                      </span>

                      <strong className="fs-6 text-dark">
                        {selectedOrder.date}
                      </strong>
                    </div>

                    <div className="col-12 col-sm-6">
                      <span className="text-muted d-block small uppercase fw-bold">
                        Payment Option
                      </span>

                      <span
                        className="badge bg-secondary text-uppercase py-1 px-2 fw-bold"
                        style={{
                          fontSize: '0.75rem',
                          borderRadius: '4px'
                        }}
                      >
                        {selectedOrder.payment}
                      </span>
                    </div>

                    <div className="col-12 col-sm-6">
                      <span className="text-muted d-block small uppercase fw-bold">
                        Billing Value
                      </span>

                      <strong
                        className="fs-6"
                        style={{ color: '#dc3545' }}
                      >
                        ₹{(selectedOrder.price || 0).toLocaleString('en-IN')}
                      </strong>
                    </div>

                  </div>

                  {/* Product */}
                  <div className="mb-4">
                    <span className="text-muted d-block small uppercase fw-bold">
                      Product Purchased
                    </span>

                    <div
                      className="p-2 bg-light text-dark fw-bold border"
                      style={{ borderRadius: '4px' }}
                    >
                      {renderProductLink(selectedOrder.product)}
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div className="mb-2">
                    <span className="text-muted d-block small uppercase fw-bold">
                      Shipping Address
                    </span>

                    <div
                      className="p-3 bg-light text-dark border"
                      style={{
                        borderRadius: '4px',
                        whiteSpace: 'pre-wrap'
                      }}
                    >
                      {selectedOrder.address}
                    </div>
                  </div>

                </div>

                {/* Modal Footer */}
                <div
                  className="modal-footer border-top-0 p-3 bg-white"
                >
                  <button
                    type="button"
                    className="btn btn-dark w-100"
                    onClick={() => setSelectedOrder(null)}
                  >
                    Close Invoice View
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

export default Order;