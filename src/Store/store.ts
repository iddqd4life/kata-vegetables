import {combineReducers, configureStore} from "@reduxjs/toolkit";
import vegetables from "../Slices/vegetables";
import cart from "../Slices/cart";

const rootReducer = combineReducers({
    vegetables,
    cart,
});

const setupStore = () => configureStore({
    reducer: rootReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore["dispatch"];

export default setupStore();