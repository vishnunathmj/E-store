import React from 'react';
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash, FaStar, FaRegStar } from 'react-icons/fa';

function ProductCard({ product, onDelete }) {
  const { id, name, category, price, stock, rating, image } = product;

  const renderStars = (rate) => {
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

  const isOutOfStock = stock <= 0;

  return (
    <div className="card h-100" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
      <div className="bg-light text-center border-bottom" style={{ height: '200px', overflow: 'hidden' }}>
        <img
          src={image || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop&q=60'}
          className="img-fluid w-100 h-100 object-fit-cover"
          alt={name}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop&q=60';
          }}
        />
      </div>
      <div className="card-body d-flex flex-column p-3">
        <span className="badge bg-secondary text-uppercase small align-self-start mb-2">{category}</span>
        <h5 className="card-title fw-bold text-truncate mb-1">
          <Link to={`/products/${id}`} className="text-decoration-none text-dark">
            {name}
          </Link>
        </h5>
        
        <div className="d-flex align-items-center mb-2">
          <div className="me-2">{renderStars(rating)}</div>
          <span className="small text-muted fw-bold">({Math.round(rating)})</span>
        </div>

        <h4 className="fw-bold mb-3" style={{ color: '#dc3545' }}>₹{price.toLocaleString('en-IN')}</h4>
        
        <div className="mt-auto pt-2 border-top border-light d-flex justify-content-between align-items-center">
          <span className={`small fw-bold ${isOutOfStock ? 'text-danger' : 'text-success'}`}>
            {isOutOfStock ? 'Out of Stock' : `${stock} in stock`}
          </span>
          <div className="d-flex gap-1">
            <Link to={`/products/edit/${id}`} className="btn btn-sm btn-outline-dark px-2 py-1" title="Edit">
              <FaEdit size={14} />
            </Link>
            <button 
              onClick={() => onDelete(id, name)} 
              className="btn btn-sm btn-outline-danger px-2 py-1" 
              title="Delete"
            >
              <FaTrash size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
