import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

// Câu 9. Gắn reducer giỏ hàng vào Redux store.
export const store = configureStore({
    reducer: {
        cart: cartReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Câu 10. Tính số món và tổng tiền từ cùng danh sách trong giỏ.
export const selectCartCount = (state: RootState) => state.cart.items.length;

export const selectCartTotal = (state: RootState) =>
    state.cart.items.reduce((total, drink) => total + drink.price, 0);
