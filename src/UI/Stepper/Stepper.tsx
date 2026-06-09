import {ActionIcon, Group, Text} from "@mantine/core";
import {IconMinus, IconPlus} from "@tabler/icons-react";

interface IStepperProps {
    inc: () => void;
    dec: () => void;
    amount: number;
}

const Stepper = ({amount, inc, dec}: IStepperProps) => {
    return (
        <Group>
            <ActionIcon color={"grey.2"} onClick={dec} data-testid={"dec"}>
                <IconMinus color={"grey"}/>
            </ActionIcon>
            <Text>{amount}</Text>
            <ActionIcon color={"grey.2"} onClick={inc} data-testid={"inc"}>
                <IconPlus color={"grey"}/>
            </ActionIcon>
        </Group>
    );
};

export default Stepper;