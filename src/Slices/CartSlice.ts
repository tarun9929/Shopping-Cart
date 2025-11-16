import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/Interface/Product";

const initialState: Product[] = []

export const CartSlice = createSlice({
    name: "Cart",
    initialState,
    reducers: {
        getCartItems : (state) => state,
        addCartItems : (state , action: PayloadAction<Product>) => {
            state.push(action.payload);
        },
    }
})

export const {getCartItems , addCartItems} = CartSlice.actions;

export default CartSlice.reducer;

