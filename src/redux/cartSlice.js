import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: {},
    totalCount: 0,
    totalPrice: 0,
  },
  reducers: {
    addItem: (state, action) => {
      const plant = action.payload;
      if (!state.items[plant.id]) {
        state.items[plant.id] = { ...plant, quantity: 1 };
      }
      state.totalCount++;
      state.totalPrice += plant.price;
    },

    increaseItem: (state, action) => {
      const id = action.payload;
      state.items[id].quantity++;
      state.totalCount++;
      state.totalPrice += state.items[id].price;
    },

    decreaseItem: (state, action) => {
      const id = action.payload;
      if (state.items[id].quantity > 1) {
        state.items[id].quantity--;
        state.totalCount--;
        state.totalPrice -= state.items[id].price;
      }
    },

    deleteItem: (state, action) => {
      const id = action.payload;
      const item = state.items[id];
      state.totalCount -= item.quantity;
      state.totalPrice -= item.price * item.quantity;
      delete state.items[id];
    }
  }
});

export const { addItem, increaseItem, decreaseItem, deleteItem } = cartSlice.actions;
export default cartSlice.reducer;
