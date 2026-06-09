import {Flex, Image, Stack, Text} from "@mantine/core";
import type CartObject from "../../Types/CartObject.ts";
import Stepper from "../Stepper/Stepper.tsx";
import useCart from "../../Hooks/useCart.ts";
import styles from "./CartItem.module.scss";

interface ICartItemProps {
    item: CartObject;
}

const CartItem = ({item}: ICartItemProps) => {
    const [name, weight] = item.name.split(" - ");
    const {dispatchCart} = useCart();

    const inc = () => dispatchCart({
        type: "CHANGE_AMOUNT",
        id: item.id,
        amount: item.amount + 1,
    });

    const dec = () => dispatchCart({
        type: "CHANGE_AMOUNT",
        id: item.id,
        amount: item.amount - 1,
    });

    return (
        <Flex gap={12} direction="row" className={styles.item}>
            <Image
                src={item.image}
                w={64}
                h={64}
            />
            <Stack gap={4} flex={1} className={styles.border}>
                <Flex gap={12} align={"center"}>
                    <Text c={"#212529"} size={"18px"} fw={600}>{name}</Text>
                    <Text c={"#868E96"} size={"14px"} fw={600}>{weight}</Text>
                </Flex>
                <Flex justify={"space-between"} align={"center"} pb={"16px"}>
                    <Text fw={600} size={"20px"} c={"#212529"}>$ {item.price * item.amount}</Text>
                    <Stepper
                        inc={inc}
                        dec={dec}
                        amount={item.amount}
                    />
                </Flex>
            </Stack>
        </Flex>
    );
};

export default CartItem;