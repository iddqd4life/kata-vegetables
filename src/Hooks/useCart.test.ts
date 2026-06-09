import {describe, expect, it} from "vitest";
import useCart from "./useCart.ts";
import {renderHook} from "@testing-library/react";
import CartProvider from "../Providers/CartProvider.tsx";

describe("useCart hook", () => {
    it('should return context inside CartProvider', () => {
        const { result } = renderHook(() => useCart(), {
            wrapper: CartProvider
        });

        expect(result.current.cartData).toEqual([]);
        expect(result.current.dispatchCart).toBeTypeOf("function");
    });

    it("should throw exception if context outside from CartProvider", () => {
        const tryRenderHook = () => {
            renderHook(() => useCart())
        };
        expect(tryRenderHook).toThrow("CartProvider?");
    })
})