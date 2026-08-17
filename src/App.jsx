import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DashBoard from './pages/DashBoard';
import Products from './pages/Products';
import AddProducts from './pages/AddProducts';
import EditProduct from './pages/EditProduct';
import ProductDetails from './pages/ProductDetails';
import Order from './pages/Order';
import Pnf from './pages/Pnf';

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="container my-5 flex-grow-1">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashBoard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/add" element={<AddProducts />} />
            <Route path="/products/edit/:id" element={<EditProduct />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/orders" element={<Order />} />
            <Route path="*" element={<Pnf />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
