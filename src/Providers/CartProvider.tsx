import {type ReactNode, useReducer} from "react";
import CartContext from "../Contexts/CartContext.ts";
import type CartObject from "../Types/CartObject.ts";
import type {ActionProps} from "../Types/ActionProps.ts";

export const reducer = (state: CartObject[], action: ActionProps): CartObject[] => {
    switch (action.type) {
        case "CHANGE_AMOUNT":
            return state
                .map(item => item.id === action.id ? ({...item, amount: action.amount}) : item)
                .filter(item => item.amount !== 0);
        case "ADD_ITEM": {
            const isItemExists = state.find(item => item.id === action.item?.id);

            if (isItemExists) {
                return state.map(item => item.id === action.item?.id ?
                    {...item, amount: item.amount + 1} : item);
            }

            return [...state, {...action.item, amount: 1}];
        }

        default:
            return state;
    }
}

const CartProvider = ({children} : {children: ReactNode}) => {
    const [cartData, dispatchCart] = useReducer(reducer, []);

    const value = {cartData, dispatchCart};

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider