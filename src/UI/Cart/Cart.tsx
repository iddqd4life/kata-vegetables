import {Flex, Stack, Image, Text} from "@mantine/core";
import CartItem from "../CartItem/CartItem.tsx";
import EmptyCart from "../../assets/images/svg/cart_empty.svg";
import {useTypedSelector} from "../../Hooks/redux.ts";

const Cart = () => {
    const cartData = useTypedSelector(state => state.cart.cartData);

    const totalAmount = cartData.reduce(
        (acc, item) => acc += (item.amount * item.price), 0
    );

    return (
        <Flex p={24} direction="column">
            {cartData.length ? (
                <Stack gap={12} w={444}>
                    {cartData.map((item) => (
                        <CartItem key={item.id} item={item} />
                    ))}
                    <Flex>
                        <Text>Total</Text>
                        <Text data-testid={"totalAmount"}>$ {totalAmount}</Text>
                    </Flex>
                </Stack>
                ) : (
                <Stack align={"center"} justify={"center"} gap={24} w={320}>
                    <Image src={EmptyCart} w={118} />
                    <Text c={"#868E96"} size={"16px"} lh={"48px"}>Your cart is empty!</Text>
                </Stack>
            )}
        </Flex>
    )
}

export default Cart;