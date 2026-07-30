import type VegetableObject from "../Types/VegetableObject.ts";
import {createSlice} from "@reduxjs/toolkit";
import {fetchVegetables} from "../Reducers/VegetablesThunk.ts";

interface IinitialState {
    vegetablesData: null | VegetableObject[];
    fetchLoading: boolean;
    errorMessage: string;
}

const initialState: IinitialState = {
    vegetablesData: null,
    fetchLoading: true,
    errorMessage: "",
}

const slice = createSlice({
    name: "vegetables",
    initialState,
    reducers: {
        addVegetables(state, action) {
            state.vegetablesData = action.payload;
        }
    },
    extraReducers: builder => {
        builder.addCase(fetchVegetables.pending, (state) => {
            state.fetchLoading = true;
        });

        builder.addCase(fetchVegetables.fulfilled, (state, action) => {
            state.fetchLoading = false;
            state.vegetablesData = action.payload;
        });

        builder.addCase(fetchVegetables.rejected, (state, action) => {
            state.fetchLoading = false;
            state.errorMessage = action.payload as string;
        })
    }
})

export const { addVegetables } = slice.actions;
export default slice.reducer;