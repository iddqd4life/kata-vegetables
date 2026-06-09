import {createContext} from "react";
import type CartContextType from "../Types/CartContextType.ts";

const CartContext = createContext<CartContextType | null>(null);

export default CartContext;
