
import store from "../Store/store.ts";
import {Provider} from "react-redux";
import React from "react";

interface IProps {
    children: React.ReactNode;
}

const ReduxStore = ({children}: IProps) => {
    return (
        <Provider store={store}>
            {children}
        </Provider>
    );
};

export default ReduxStore;