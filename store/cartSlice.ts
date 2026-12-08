import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Drink } from "../components/DrinkCard";

type CartState = {
    items: Drink[];
};

const initialState: CartState = { items: [] };

// Câu 9. Thêm mỗi id một lần và xóa món theo id.
const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, action: PayloadAction<Drink>) {
            const drink = action.payload;
            const exists = state.items.some((item) => item.id === drink.id);

            if (!exists) {
                state.items.push(drink);
            }
        },
        removeFromCart(state, action: PayloadAction<string>) {
            state.items = state.items.filter(
                (item) => item.id !== action.payload,
            );
        },
    },
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
