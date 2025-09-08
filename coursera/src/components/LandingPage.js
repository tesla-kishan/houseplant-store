import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  const style = {
    height: '60vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1400&q=80')",
    backgroundSize: 'cover',
    color: '#fff',
    textAlign: 'center',
    padding: '40px',
  };
  return (
    <section style={style}>
      <div style={{ background: 'rgba(0,0,0,0.35)', padding: '20px', borderRadius: '8px' }}>
        <h1>Welcome to Houseplant Store</h1>
        <p>Bring life to your room — carefully selected indoor and succulent plants.</p>
        <Link to="/products">
          <button style={{ padding: '10px 16px', marginTop: '10px', cursor: 'pointer' }}>Get Started</button>
        </Link>
      </div>
    </section>
  );
}