import React from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import './App.css';
import { CartProvider } from './CartContext';
import { ProductList } from './components/ProductList';
import { Cart } from './components/Cart';

const App = () => {
  return (
    <CartProvider>
      <div className="app-shell">
        <header className="app-header">
          <div className="top-navbar">
            <div className="brand">
              <span className="brand-logo">CartX</span>
            </div>
            <nav className="nav">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive ? 'nav-link nav-link-active' : 'nav-link'
                }
              >
                Products
              </NavLink>
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  isActive ? 'nav-link nav-link-active' : 'nav-link'
                }
              >
                Cart
              </NavLink>
            </nav>
          </div>
          <p className="muted hero-text">
            Welcome to CartX - where smart shopping meets simplicity.
          </p>
        </header>
        <main className="layout-single">
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </main>
      </div>
    </CartProvider>
  );
};

export default App;

