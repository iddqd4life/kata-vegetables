import type VegetableObject from "./VegetableObject.ts";

export type ActionProps =
    | { type: "CHANGE_AMOUNT", id: number, amount: number }
    | { type: "ADD_ITEM", item: VegetableObject };

