import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {}, // { [id]: { id, name, price, image, quantity } }
  totalQuantity: 0,
  totalPrice: 0,
};

function calculateTotals(items) {
  let qty = 0;
  let price = 0;
  Object.values(items).forEach(item => {
    qty += item.quantity;
    price += item.quantity * item.price;
  });
  return { qty, price };
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const p = action.payload;
      if (!state.items[p.id]) {
        state.items[p.id] = { ...p, quantity: 1 };
      }
      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.qty;
      state.totalPrice = totals.price;
    },
    increaseQty(state, action) {
      const id = action.payload;
      if (state.items[id]) {
        state.items[id].quantity += 1;
      }
      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.qty;
      state.totalPrice = totals.price;
    },
    decreaseQty(state, action) {
      const id = action.payload;
      if (state.items[id] && state.items[id].quantity > 1) {
        state.items[id].quantity -= 1;
      }
      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.qty;
      state.totalPrice = totals.price;
    },
    removeItem(state, action) {
      const id = action.payload;
      if (state.items[id]) {
        delete state.items[id];
      }
      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.qty;
      state.totalPrice = totals.price;
    },
    clearCart(state) {
      state.items = {};
      state.totalQuantity = 0;
      state.totalPrice = 0;
    },
  },
});

export const { addItem, increaseQty, decreaseQty, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;