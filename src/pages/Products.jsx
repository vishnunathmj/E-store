import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getAllProductsAPI, deleteProductAPI } from '../services/apiServices';
import ProductCard from '../components/Productcard';
import { FaPlus, FaUndo, FaExclamationTriangle, FaTimes, FaTrash } from 'react-icons/fa';

function Products() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('Default');
  const [deleteInfo, setDeleteInfo] = useState({ id: null, name: '' });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const fetchProducts = async () => {
    try {
      const res = await getAllProductsAPI();
      setProducts(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, stockFilter, sortOrder]);

  const categories = useMemo(() => {
    const list = products.map((p) => p.category);
    return ['All', ...Array.from(new Set(list))];
  }, [products]);

  const processedProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery.trim() !== '') {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (stockFilter === 'In Stock') {
      result = result.filter((p) => p.stock > 0);
    } else if (stockFilter === 'Out of Stock') {
      result = result.filter((p) => p.stock <= 0);
    }

    if (sortOrder === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOrder === 'rating-desc') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, searchQuery, selectedCategory, stockFilter, sortOrder]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return processedProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [processedProducts, currentPage]);

  const totalPages = Math.ceil(processedProducts.length / itemsPerPage);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setStockFilter('All');
    setSortOrder('Default');
  };

  const triggerDeleteConfirm = (id, name) => {
    setDeleteInfo({ id, name });
  };

  const handleDeleteProduct = async () => {
    if (!deleteInfo.id) return;
    try {
      await deleteProductAPI(deleteInfo.id);
      setProducts((prev) => prev.filter((p) => p.id !== deleteInfo.id));
      setDeleteInfo({ id: null, name: '' });
    } catch (err) {
      alert('Failed to delete product. Please try again.');
      console.error(err);
    }
  };

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 border-bottom pb-2 gap-3">
        <h1 className="fw-bold mb-0">MANAGE PRODUCTS</h1>
        <Link to="/products/add" className="btn btn-danger d-flex align-items-center py-2 px-3">
          <FaPlus className="me-2" /> Add Product
        </Link>
      </div>

      <div className="card p-3 bg-white mb-4" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
        <div className="row g-3">
          <div className="col-12 col-md-4">
            <input
              type="text"
              className="form-control"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by name..."
            />
          </div>

          <div className="col-6 col-sm-4 col-md-2">
            <select
              className="form-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by Category"
            >
              <option value="All">All Categories</option>
              {categories.filter(c => c !== 'All').map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="col-6 col-sm-4 col-md-2">
            <select
              className="form-select"
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              aria-label="Filter by Stock Availability"
            >
              <option value="All">All Stock Levels</option>
              <option value="In Stock">In Stock Only</option>
              <option value="Out of Stock">Out of Stock Only</option>
            </select>
          </div>

          <div className="col-6 col-sm-4 col-md-2">
            <select
              className="form-select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              aria-label="Sort products"
            >
              <option value="Default">Default Sort</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          <div className="col-6 col-md-2 d-flex justify-content-end">
            <button
              onClick={handleResetFilters}
              className="btn btn-outline-dark w-100 px-2 d-flex align-items-center justify-content-center"
              title="Reset Filters"
            >
              <FaUndo className="me-1" size={12} /> <span className="small">Reset</span>
            </button>
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <span className="small fw-bold text-muted">
          {processedProducts.length > 0
            ? `Showing ${(currentPage - 1) * itemsPerPage + 1} - ${Math.min(processedProducts.length, currentPage * itemsPerPage)} of ${processedProducts.length} products`
            : 'Showing 0 of 0 products'}
        </span>
      </div>

      {processedProducts.length === 0 ? (
        <div className="card p-5 bg-white text-center" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
          <p className="text-muted mb-0 fw-bold">No products match your search or filter criteria.</p>
          <button onClick={handleResetFilters} className="btn btn-danger mt-3">
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {paginatedProducts.map((product) => (
            <div key={product.id} className="col-12 col-md-6 col-lg-4">
              <ProductCard product={product} onDelete={triggerDeleteConfirm} />
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="d-flex justify-content-center align-items-center gap-2 mt-4 pt-3 border-top">
          <button
            className="btn btn-outline-dark btn-sm py-1 px-3"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <span className="small fw-bold text-muted px-2">
            {currentPage} of {totalPages}
          </span>

          <button
            className="btn btn-outline-dark btn-sm py-1 px-3"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

      {deleteInfo.id !== null && (
        <>
          <div className="modal-backdrop show" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
          <div className="modal show d-block" tabIndex="-1" role="dialog" style={{ top: '20%' }}>
            <div className="modal-dialog" role="document">
              <div className="modal-content" style={{ border: '1px solid rgba(0,0,0,0.2)', borderRadius: '4px', backgroundColor: '#ffffff', overflow: 'hidden' }}>
                <div className="modal-header d-flex justify-content-between align-items-center" style={{ borderBottom: '1px solid #dee2e6', backgroundColor: '#f8f9fa', color: '#212529', padding: '15px' }}>
                  <h5 className="modal-title fw-bold">CONFIRM DELETE</h5>
                  <button 
                    type="button" 
                    className="btn btn-link text-dark p-0 border-0" 
                    onClick={() => setDeleteInfo({ id: null, name: '' })}
                  >
                    <FaTimes size={20} />
                  </button>
                </div>
                <div className="modal-body p-4 bg-white">
                  <div className="d-flex align-items-center mb-3">
                    <FaTrash style={{ color: '#dc3545' }} className="me-3" size={28} />
                    <p className="mb-0 fw-bold fs-5">Are you sure you want to delete this product?</p>
                  </div>
                  <div className="p-3 bg-light mb-3" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
                    <span className="text-muted d-block small uppercase fw-bold">Product Name</span>
                    <strong className="fs-6 text-dark">{deleteInfo.name}</strong>
                  </div>
                  <p className="text-danger small fw-bold mb-0">This action is permanent and cannot be undone.</p>
                </div>
                <div className="modal-footer border-top-0 d-flex gap-2 justify-content-end p-3 bg-white">
                  <button
                    type="button"
                    className="btn btn-outline-dark"
                    onClick={() => setDeleteInfo({ id: null, name: '' })}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={handleDeleteProduct}
                  >
                    Yes, Delete Product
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

export default Products;
