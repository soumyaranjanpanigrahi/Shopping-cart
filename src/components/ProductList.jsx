import React, { useMemo, useState } from 'react';
import { useCart } from '../CartContext';

// Local product images from src/assets/products (using your original filenames)
import imgHeadphones from '../assets/products/Wireless Headphone.jpg';
import imgCoffeeMug from '../assets/products/Coffee Mug (2).jpg';
import imgRunningShoes from '../assets/products/Running shoes (2).jpg';
import imgNotebook from '../assets/products/Notebook (2).jpg';
import imgPhoneStand from '../assets/products/Phone Stand.jpg';
import imgWaterBottle from '../assets/products/Waterbottle.jpg';
import imgDeskLamp from '../assets/products/Lamp.jpg';
import imgBackpack from '../assets/products/Back pack.jpg';
import imgGamingMouse from '../assets/products/Gaming Mouse (2).jpg';
import imgChairCushion from '../assets/products/Chair cushion.jpg';

const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 6000,
    image: imgHeadphones,
    availableQty: 20,
    category: 'Electronics',
  },
  {
    id: 2,
    name: 'Coffee Mug',
    price: 200,
    image: imgCoffeeMug,
    availableQty: 25,
    category: 'Home',
  },
  {
    id: 3,
    name: 'Running Shoes',
    price: 4500,
    image: imgRunningShoes,
    availableQty: 8,
    category: 'Sports',
  },
  {
    id: 4,
    name: 'Notebook',
    price: 50,
    image: imgNotebook,
    availableQty: 50,
    category: 'Office',
  },
  {
    id: 5,
    name: 'Smartphone Stand',
    price: 500,
    image: imgPhoneStand,
    availableQty: 30,
    category: 'Electronics',
  },
  {
    id: 6,
    name: 'Water Bottle',
    price: 200,
    image: imgWaterBottle,
    availableQty: 40,
    category: 'Sports',
  },
  {
    id: 7,
    name: 'Desk Lamp',
    price: 1500,
    image: imgDeskLamp,
    availableQty: 18,
    category: 'Home',
  },
  {
    id: 8,
    name: 'Backpack',
    price: 3000,
    image: imgBackpack,
    availableQty: 22,
    category: 'Travel',
  },
  {
    id: 9,
    name: 'Gaming Mouse',
    price: 1200,
    image: imgGamingMouse,
    availableQty: 16,
    category: 'Electronics',
  },
  {
    id: 10,
    name: 'Office Chair Cushion',
    price: 5000,
    image: imgChairCushion,
    availableQty: 27,
    category: 'Office',
  },
];

const categories = ['All', ...Array.from(new Set(SAMPLE_PRODUCTS.map(p => p.category)))];

export const ProductList = () => {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState('');
  const [expandedProduct, setExpandedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    return SAMPLE_PRODUCTS.filter(p => {
      const categoryOk = selectedCategory === 'All' || p.category === selectedCategory;
      const priceOk = maxPrice === '' || p.price <= Number(maxPrice);
      return categoryOk && priceOk;
    });
  }, [selectedCategory, maxPrice]);

  return (
    <section className="card">
      <header className="card-header">
        <div>
          <h2>Products</h2>
          <p className="muted">Browse and add items to your cart.</p>
        </div>
        <div className="filters">
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Max price"
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
            min={0}
          />
        </div>
      </header>
      <div className="product-grid">
        {filteredProducts.map(product => (
          <article key={product.id} className="product-card">
            <button
              type="button"
              className="product-image-btn"
              onClick={() => setExpandedProduct(product)}
            >
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
            </button>
            <div className="product-body">
              <h3>{product.name}</h3>
              <p className="muted">{product.category}</p>
              <div className="product-meta">
                <span className="price">₹{product.price.toFixed(2)}</span>
                <span className="stock">{product.availableQty} in stock</span>
              </div>
              <button
                className="primary-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </article>
        ))}
        {filteredProducts.length === 0 && (
          <p className="muted">No products match your filters.</p>
        )}
      </div>

      {expandedProduct && (
        <div
          className="product-modal-backdrop"
          onClick={() => setExpandedProduct(null)}
        >
          <div
            className="product-modal"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="product-modal-close"
              onClick={() => setExpandedProduct(null)}
            >
              ✕
            </button>
            <img
              src={expandedProduct.image}
              alt={expandedProduct.name}
              className="product-modal-image"
            />
            <h3>{expandedProduct.name}</h3>
            <p className="muted">{expandedProduct.category}</p>
            <div className="product-meta">
              <span className="price">
                ₹{expandedProduct.price.toFixed(2)}
              </span>
              <span className="stock">
                {expandedProduct.availableQty} in stock
              </span>
            </div>
            <button
              className="primary-btn"
              onClick={() => {
                addToCart(expandedProduct);
                setExpandedProduct(null);
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </section>
  );
};


