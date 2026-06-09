import type {Dispatch} from "react";
import type CartObject from "./CartObject.ts";
import type {ActionProps} from "./ActionProps.ts";

export default interface CartContextType {
    cartData: CartObject[];
    dispatchCart: Dispatch<ActionProps>;
}