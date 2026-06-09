import ThemedUI from "./Providers/ThemedUI.tsx";
import {AppShell} from "@mantine/core";
import Header from "./Components/Header/Header.tsx";
import MainLayout from "./Components/MainLayout/MainLayout.tsx";
import CartProvider from "./Providers/CartProvider.tsx";

const App = () => (
    <ThemedUI>
        <AppShell withBorder={false}>
            <CartProvider>
                <AppShell.Header px={20} py={13} >
                    <Header/>
                </AppShell.Header>

                <AppShell.Main px={80} py={120} bg={"grey.1"}>
                    <MainLayout/>
                </AppShell.Main>
            </CartProvider>
        </AppShell>
    </ThemedUI>
)

export default App
