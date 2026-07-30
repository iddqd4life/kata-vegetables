import {describe, expect, it} from "vitest";
import type VegetableObject from "../../Types/VegetableObject.ts";
import type {ReactNode} from "react";
import {MantineProvider} from "@mantine/core";
import {render, screen} from "@testing-library/react";
import VegetableCard from "./VegetableCard.tsx";
import userEvent from "@testing-library/user-event";
import ReduxStore from "../../Providers/ReduxStore.tsx";
import {clearCart} from "../../Slices/cart.ts";
import store from "../../Store/store.ts";

const mockCartItem: VegetableObject = {
    id: 1337,
    name: "Cucumber - 1kg",
    price: 10,
    image: "",
    category: "vegetables",
};

const wrapper = ({children}: {children: ReactNode}) => (
    <MantineProvider>
        <ReduxStore>{children}</ReduxStore>
    </MantineProvider>
)

describe('VegetableCard component', () => {
    beforeEach(() => {
        store.dispatch(clearCart());
    })

   it("should renders correctly", () => {
        render(<VegetableCard vegetable={mockCartItem} />, { wrapper });
        expect(screen.getByText("Cucumber")).toBeInTheDocument();
        expect(screen.getByText("1kg")).toBeInTheDocument();
        expect(screen.getByText("$ 10")).toBeInTheDocument();
   });

    it("shouldn't show stepper if item not in the cart", () => {
        render(<VegetableCard vegetable={mockCartItem} />, { wrapper });
        expect(screen.queryByTestId("inc")).not.toBeInTheDocument();
        expect(screen.queryByTestId("dec")).not.toBeInTheDocument();
    });

    it("should show stepper if item in the cart", async () => {
        render(<VegetableCard vegetable={mockCartItem} />, { wrapper });
        await userEvent.click(screen.getByText("Add to cart"));
        expect(screen.getByTestId("inc")).toBeInTheDocument();
        expect(screen.getByTestId("dec")).toBeInTheDocument();
    });

    it("should update amount on inc click", async () => {
        render(<VegetableCard vegetable={mockCartItem} />, { wrapper });
        await userEvent.click(screen.getByText("Add to cart"));
        await userEvent.click(screen.getByTestId("inc"));
        expect(screen.getByText("2")).toBeInTheDocument();
    });
});