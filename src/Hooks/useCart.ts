import {useContext} from "react";
import CartContext from "../Contexts/CartContext.ts";

export const useCart = () => {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("CartProvider?");
    }

    return context;
}

export default useCart;