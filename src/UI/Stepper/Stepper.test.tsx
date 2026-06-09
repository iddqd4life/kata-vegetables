import {describe, expect, it, vi} from "vitest";
import Stepper from "./Stepper";
import {render, screen} from "@testing-library/react";
import {MantineProvider} from "@mantine/core";
import userEvent from "@testing-library/user-event";

describe("Stepper component", () => {
    it("should renders correctly", () => {
        render(<Stepper amount={1337} dec={vi.fn()} inc={vi.fn()} />, {
            wrapper: MantineProvider
        });
        expect(screen.getByText("1337")).toBeInTheDocument();
    });

    it("should calls inc callback", async () => {
        const inc = vi.fn();
        render(<Stepper amount={1337} dec={vi.fn()} inc={inc} />, {
            wrapper: MantineProvider
        });
        await userEvent.click(screen.getByTestId("inc"));
        expect(inc).toHaveBeenCalledOnce();
    });

    it("should calls dec callback", async () => {
        const dec = vi.fn();
        render(<Stepper amount={1337} dec={dec} inc={vi.fn()} />, {
            wrapper: MantineProvider
        });
        await userEvent.click(screen.getByTestId("dec"));
        expect(dec).toHaveBeenCalledOnce();
    });
})