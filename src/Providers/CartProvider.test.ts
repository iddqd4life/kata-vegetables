import { reducer } from "./CartProvider.tsx";
import { describe, it, expect } from "vitest";
import type VegetableObject from "../Types/VegetableObject.ts";
import type CartObject from "../Types/CartObject.ts";

const mockCartItem: VegetableObject = {
    id: 1337,
    name: "Cucumber - 1kg",
    price: 10,
    image: "",
    category: "vegetables",
}

describe("Cart reducer", () => {
    describe("ADD_ITEM", () => {
        it("should add an item to the cart with amount = 1", () => {
            const state = reducer([], { type: "ADD_ITEM", item: mockCartItem });
            expect(state).toHaveLength(1);
            expect(state[0].amount).equals(1);
        });

        it("should increment amount if item exists", () => {
            const initialState: CartObject[] = [{...mockCartItem, amount: 1}];
            const state = reducer(initialState, { type: "ADD_ITEM", item: mockCartItem });
            expect(state).toHaveLength(1);
            expect(state[0].amount).equals(2);
        });
    });

    describe("CHANGE_AMOUNT", () => {
        it("should remove item if amount = 0", () => {
            const initialState: CartObject[] = [{...mockCartItem, amount: 1}];
            const state = reducer(initialState, { type: "CHANGE_AMOUNT", id: mockCartItem.id, amount: 0 });
            expect(state).toHaveLength(0);
        });

        it("should update item's amount", () => {
            const initialState: CartObject[] = [{...mockCartItem, amount: 1}];
            const state = reducer(initialState, { type: "CHANGE_AMOUNT", id: mockCartItem.id, amount: 3 });
            expect(state[0].amount).equals(3);
        });

        it("shouldn't change other items", () => {
            const initialState: CartObject[] = [
                {...mockCartItem, amount: 1},
                {...mockCartItem, id: 123, amount: 3},
            ];
            const state = reducer(initialState, { type: "CHANGE_AMOUNT", id: mockCartItem.id, amount: 10 });
            expect(state.find(item => item.id === mockCartItem.id)?.amount).equals(10);
            expect(state.find(item => item.id !== mockCartItem.id)?.amount).equals(3);
        })
    })
});