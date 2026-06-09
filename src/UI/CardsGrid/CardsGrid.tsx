import type {ReactNode} from "react";
import styles from "./CardsGrid.module.scss";

const CardsGrid = ({children}: {children: ReactNode}) => {
    return (
        <div className={styles.grid}>
            {children}
        </div>
    );
};

export default CardsGrid;