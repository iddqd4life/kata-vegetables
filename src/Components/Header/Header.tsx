import {Badge, Button, Group, Popover} from "@mantine/core";
import Logo from "../../UI/Logo/Logo.tsx";
import {IconShoppingCart} from "@tabler/icons-react";
import Cart from "../../UI/Cart/Cart.tsx";
import {useTypedSelector} from "../../Hooks/redux.ts";

const Header = () => {
    const cartData = useTypedSelector(state => state.cart.cartData);

    return (
        <Group justify="space-between">
            <Logo/>
            <Popover>
                <Popover.Target>
                    <Button
                        justify={"center"}
                        rightSection={<IconShoppingCart size={20} />}
                        leftSection={cartData.length > 0 && <Badge circle bg={"grey.0"} c={"grey.9"}>{cartData.length}</Badge>}
                    >
                        Cart
                    </Button>
                </Popover.Target>
                <Popover.Dropdown p={0}>
                    <Cart/>
                </Popover.Dropdown>
            </Popover>
        </Group>
    );
};

export default Header;