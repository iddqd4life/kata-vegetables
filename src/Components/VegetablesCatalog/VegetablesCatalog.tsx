import {Loader, Text} from "@mantine/core";
import VegetableCard from "../../UI/VegetableCard/VegetableCard.tsx";
import CardsGrid from "../../UI/CardsGrid/CardsGrid.tsx";
import {useTypedDispatch, useTypedSelector} from "../../Hooks/redux.ts";
import {useEffect} from "react";
import {fetchVegetables} from "../../Reducers/VegetablesThunk.ts";

const VegetablesCatalog = () => {
    const dispatch = useTypedDispatch();
    const {vegetablesData, fetchLoading, errorMessage} = useTypedSelector((state) => state.vegetables);

    useEffect(() => {
        dispatch(fetchVegetables());
    }, [dispatch]);

    return (
        <CardsGrid>
            {errorMessage && <Text>{errorMessage}</Text>}
            {fetchLoading && <Loader/>}
            {vegetablesData && vegetablesData.map(item => <VegetableCard key={item.id} vegetable={item}/>)}
        </CardsGrid>
    );
};

export default VegetablesCatalog;