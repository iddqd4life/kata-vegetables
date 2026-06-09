import type VegetableObject from "./VegetableObject.ts";

export default interface CartObject extends VegetableObject {
    amount: number;
}