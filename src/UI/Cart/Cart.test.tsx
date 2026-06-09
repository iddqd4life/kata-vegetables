import {describe, expect, it} from "vitest";
import type VegetableObject from "../../Types/VegetableObject.ts";
import type {ReactNode} from "react";
import {MantineProvider} from "@mantine/core";
import CartProvider from "../../Providers/CartProvider.tsx";
import {render, screen} from "@testing-library/react";
import Cart from "./Cart.tsx";
import VegetableCard from "../VegetableCard/VegetableCard.tsx";
import userEvent from "@testing-library/user-event";

const mockCartItem: VegetableObject = {
    id: 1337,
    name: "Cucumber - 1kg",
    price: 10,
    image: "",
    category: "vegetables",
}

const wrapper = ({children}: {children: ReactNode}) => (
    <MantineProvider>
        <CartProvider>{children}</CartProvider>
    </MantineProvider>
)

describe("Cart component", () => {
    it("should show 'your cart is empty' if cart is empty", () => {
        render(<Cart/>, { wrapper });
        expect(screen.getByText("Your cart is empty!")).toBeInTheDocument();
    });

    it("should count total amount", async () => {
        render((
            <>
                <Cart />
                <VegetableCard vegetable={mockCartItem} />
            </>
        ), { wrapper });

        await userEvent.click(screen.getByText("Add to cart"));
        await userEvent.click(screen.getByText("Add to cart"));
        expect(screen.getByTestId("totalAmount")).toHaveTextContent(`$ ${mockCartItem.price * 2}`);
    });

})