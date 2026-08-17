import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaStore, FaChartBar, FaBoxes, FaClipboardList } from 'react-icons/fa';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark py-2 sticky-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center fw-bold" to="/">
          <FaStore className="me-2" size={24} />
          <span>E-STORE ADMIN</span>
        </NavLink>
        <div className="d-flex" id="navbarNav">
          <ul className="navbar-nav ms-auto flex-row gap-3">
            <li className="nav-item">
              <NavLink 
                to="/" 
                className={({ isActive }) => `nav-link nav-link-custom d-flex align-items-center ${isActive ? 'active' : ''}`}
                end
              >
                <FaChartBar className="me-1" /> <span className="d-none d-sm-inline">Dashboard</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/products" 
                className={({ isActive }) => `nav-link nav-link-custom d-flex align-items-center ${isActive ? 'active' : ''}`}
              >
                <FaBoxes className="me-1" /> <span className="d-none d-sm-inline">Products</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/orders" 
                className={({ isActive }) => `nav-link nav-link-custom d-flex align-items-center ${isActive ? 'active' : ''}`}
              >
                <FaClipboardList className="me-1" /> <span className="d-none d-sm-inline">Orders</span>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
