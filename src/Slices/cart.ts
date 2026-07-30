import {createSlice} from "@reduxjs/toolkit";
import type CartObject from "../Types/CartObject.ts";

interface IinitialState {
    cartData: CartObject[];
}

const initialState: IinitialState = {
    cartData: [],
}

const slice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, action) {
            const isItemExists = state.cartData.find(item => item.id === action.payload.id);

            if (isItemExists) {
                state.cartData =  state.cartData.map(item => item.id === action.payload.id ?
                    {...item, amount: item.amount + 1} : item);
            } else {
                state.cartData = [...state.cartData, {...action.payload, amount: 1}];
            }
        },

        changeAmount(state, action) {
            state.cartData =
                state.cartData.map(item => item.id === action.payload.id ? ({...item, amount: action.payload.amount}) : item)
                .filter(item => item.amount !== 0);
        },

        clearCart(state) {
            state.cartData = [];
        }
    }
})

export const { addToCart, changeAmount, clearCart } = slice.actions;
export default slice.reducer;