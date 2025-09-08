import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increaseQty, decreaseQty, removeItem } from '../redux/cartSlice';
import { Link } from 'react-router-dom';

export default function CartPage() {
  const itemsObj = useSelector(state => state.cart.items);
  const items = Object.values(itemsObj);
  const totalQuantity = useSelector(state => state.cart.totalQuantity);
  const totalPrice = useSelector(state => state.cart.totalPrice);
  const dispatch = useDispatch();

  if (items.length === 0) {
    return (
      <div>
        <h2>Your cart is empty</h2>
        <Link to="/products"><button>Continue shopping</button></Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Shopping Cart</h2>
      <p>Total items: {totalQuantity}</p>
      <div>
        {items.map(item => (
          <div key={item.id} style={{ display: 'flex', gap: '12px', alignItems: 'center', borderBottom: '1px solid #eee', padding: '12px 0' }}>
            <img src={item.image} alt={item.name} style={{ width: '100px', height: '70px', objectFit: 'cover', borderRadius: '6px' }} />
            <div style={{ flex: 1 }}>
              <h4 style={{ margin: 0 }}>{item.name}</h4>
              <p style={{ margin: '6px 0' }}>Unit price: ₹{item.price}</p>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
                <button onClick={() => dispatch(removeItem(item.id))} style={{ marginLeft: '12px' }}>Delete</button>
              </div>
            </div>
            <div>
              <p style={{ margin: 0 }}>Subtotal</p>
              <p style={{ fontWeight: 700 }}>₹{item.quantity * item.price}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3>Total: ₹{totalPrice}</h3>
        <button onClick={() => alert('Coming soon!')}>Checkout</button>
        <Link to="/products"><button style={{ marginLeft: '8px' }}>Continue shopping</button></Link>
      </div>
    </div>
  );
}