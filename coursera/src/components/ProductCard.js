import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../redux/cartSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const inCart = useSelector(state => Boolean(state.cart.items[product.id]));

  function handleAdd() {
    dispatch(addItem(product));
  }

  return (
    <div style={{ border: '1px solid #ddd', padding: '12px', width: '220px', borderRadius: '8px' }}>
      <img src={product.image} alt={product.name} style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '6px' }} />
      <h4 style={{ margin: '8px 0' }}>{product.name}</h4>
      <p>₹{product.price}</p>
      <button onClick={handleAdd} disabled={inCart} style={{ padding: '8px', cursor: inCart ? 'not-allowed' : 'pointer' }}>
        {inCart ? 'Added' : 'Add to Cart'}
      </button>
    </div>
  );
}