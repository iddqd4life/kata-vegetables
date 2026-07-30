import {createAsyncThunk} from "@reduxjs/toolkit";

export const fetchVegetables = createAsyncThunk(
    "vegetables/fetchVegetables",
    async (_, {rejectWithValue}) => {
        try {
            const res = await fetch("https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json1");

            if (!res.ok) {
                throw new Error("Fetch failed!");
            }

            return await res.json();
        } catch (error) {
            return rejectWithValue(error instanceof Error ? error.message : "some error occured");
        }
    }
)