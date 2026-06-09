import {Button, Card, Group, Image, Stack, Text} from "@mantine/core";
import type VegetableObject from "../../Types/VegetableObject.ts";
import {IconShoppingCart} from "@tabler/icons-react";
import Stepper from "../Stepper/Stepper.tsx";
import useCart from "../../Hooks/useCart.ts";

const VegetableCard = ({vegetable}: { vegetable: VegetableObject }) => {
    const [splitName, splitWeight] = vegetable.name.split(" - ");
    const {cartData, dispatchCart} = useCart();
    const cartItem = cartData.find(item => item.id === vegetable.id);
    const amount = cartItem?.amount ?? 0;

    const inc = () => dispatchCart({
        type: "CHANGE_AMOUNT",
        id: vegetable.id,
        amount: amount + 1,
    });

    const dec = () => dispatchCart({
        type: "CHANGE_AMOUNT",
        id: vegetable.id,
        amount: amount - 1,
    });

    const addItemHandler = () => dispatchCart({
        type: "ADD_ITEM",
        item: vegetable,
    })

    return (
        <Card p={16} radius={24}>
            <Stack gap={16}>
                <Image
                    src={vegetable.image}
                    alt={vegetable.name}
                    w={276}
                    h={276}
                    m={"auto"}
                />
                <Group justify={"space-between"} h={28}>
                    <Group align={"center"} gap={12}>
                        <Text fw={600} size={"18px"} c={"grey.9"}>{splitName}</Text>
                        <Text size={"14px"} tt={"lowercase"} c={"grey.5"}>{splitWeight}</Text>
                    </Group>
                    {amount > 0 && <Stepper amount={amount} inc={inc} dec={dec}/>}
                </Group>
                <Group gap={12} justify={"space-between"} align={"center"}>
                    <Text fw={600} size={"20px"}>$ {vegetable.price}</Text>
                    <Button
                        style={{ flexGrow: 1 }}
                        variant={"light"}
                        rightSection={<IconShoppingCart />}
                        size={"44px"}
                        onClick={addItemHandler}
                    >
                        <Text fw={700} size={"16px"}>Add to cart</Text>
                    </Button>
                </Group>
            </Stack>
        </Card>
    );
};

export default VegetableCard;