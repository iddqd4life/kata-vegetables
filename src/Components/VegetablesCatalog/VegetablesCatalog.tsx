import {Loader, Text} from "@mantine/core";
import VegetableCard from "../../UI/VegetableCard/VegetableCard.tsx";
import {useFetch} from "@mantine/hooks";
import type VegetableObject from "../../Types/VegetableObject.ts";
import CardsGrid from "../../UI/CardsGrid/CardsGrid.tsx";

const VegetablesCatalog = () => {
    const {data, error} = useFetch<VegetableObject[]>("https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json");

    return (
        <CardsGrid>
            {error && <Text>{error.message}</Text>}
            {/* mantine's loading status a little bit buggy */}
            {!data && !error && <Loader/>}
            {data && data.map(item => <VegetableCard key={item.id} vegetable={item}/>)}
        </CardsGrid>
    );
};

export default VegetablesCatalog;