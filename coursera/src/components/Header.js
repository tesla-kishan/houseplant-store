import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Header() {
  const total = useSelector(state => state.cart.totalQuantity);
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', background: '#0b6b3a', color: 'white' }}>
      <div style={{ fontWeight: 700, fontSize: '18px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Houseplant Store</Link>
      </div>
      <nav style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Link to="/products" style={{ color: 'white', textDecoration: 'none' }}>Products</Link>
        <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>
          🛒 Cart ({total})
        </Link>
      </nav>
    </header>
  );
}
