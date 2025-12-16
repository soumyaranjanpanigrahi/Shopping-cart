import React, { useState } from 'react';
import { useCart } from '../CartContext';

export const Cart = () => {
  const { items, totalItems, totalPrice, removeFromCart, updateQuantity, clearCart } =
    useCart();
  const [showMessage, setShowMessage] = useState(null);

  const handleCheckout = () => {
    if (!items.length) {
      setShowMessage('Your cart is empty.');
      return;
    }
    setShowMessage('Thank you! This is a mock checkout confirmation.');
    clearCart();
  };

  return (
    <section className="card">
      <header className="card-header">
        <div>
          <h2>Your Cart</h2>
          <p className="muted">
            {totalItems} item{totalItems === 1 ? '' : 's'} in your cart
          </p>
        </div>
        <div className="cart-summary">
          <span>Total: ₹{totalPrice.toFixed(2)}</span>
          <button className="secondary-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </header>

      <div className="cart-items">
        {items.map(item => (
          <div key={item.product.id} className="cart-row">
            <div className="cart-main">
              <span className="cart-name">{item.product.name}</span>
              <span className="muted">
                ₹{item.product.price.toFixed(2)} each &middot;{' '}
                {item.product.availableQty} available
              </span>
            </div>
            <div className="cart-controls">
              <label>
                Qty:{' '}
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() =>
                    updateQuantity(
                      item.product.id,
                      Math.max(1, item.quantity - 1)
                    )
                  }
                >
                  -
                </button>
                <input
                  type="number"
                  min={1}
                  max={item.product.availableQty}
                  value={item.quantity}
                  onChange={e =>
                    updateQuantity(
                      item.product.id,
                      Number(e.target.value || 1)
                    )
                  }
                />
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() =>
                    updateQuantity(
                      item.product.id,
                      Math.min(item.product.availableQty, item.quantity + 1)
                    )
                  }
                >
                  +
                </button>
              </label>
              <span className="cart-line-total">
                ₹{(item.quantity * item.product.price).toFixed(2)}
              </span>
              <button
                className="link-btn"
                onClick={() => removeFromCart(item.product.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="muted">Your cart is empty. Add some products to get started.</p>
        )}
      </div>

      {showMessage && <div className="toast">{showMessage}</div>}
    </section>
  );
};


