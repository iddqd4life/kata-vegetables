import {Stack, Title} from "@mantine/core";
import VegetablesCatalog from "../VegetablesCatalog/VegetablesCatalog.tsx";

const MainLayout = () => {
    return (
        <Stack m={"auto"} align={"start"} justify={"center"}>
            <Title>Catalog</Title>
            <VegetablesCatalog/>
        </Stack>
    );
};

export default MainLayout;