import React from 'react';
import products from '../data/products';
import ProductCard from './ProductCard';

export default function ProductList() {
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div>
      <h2>Products</h2>
      {categories.map(cat => (
        <section key={cat} style={{ marginBottom: '24px' }}>
          <h3>{cat}</h3>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            {products.filter(p => p.category === cat).map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}