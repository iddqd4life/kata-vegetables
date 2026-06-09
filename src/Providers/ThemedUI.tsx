import {createTheme, MantineProvider} from "@mantine/core";
import type { MantineColorsTuple } from "@mantine/core";
import type {ReactNode} from "react";

const green: MantineColorsTuple = [
    '#eafbee',
    '#dbf2e0',
    '#b9e1c2',
    '#94d0a1',
    '#74c186',
    '#60b874',
    '#54b46a',
    '#449e59',
    '#398d4d',
    '#2a7a3f'
];

const grey: MantineColorsTuple = [
    '#F3F5FA', '#E9ECEF',
    '#DEE2E6', '#CED4DA', '#CED4DA',
    '#868E96', '#495057', '#495057',
    '#343A40', '#212529'
];

const theme = createTheme({
    colors: { green, grey },
    primaryColor: "green"
})

const ThemedUI = ({children} : {children: ReactNode}) => {
    return (
        <MantineProvider theme={theme}>
            {children}
        </MantineProvider>
    );
};

export default ThemedUI;