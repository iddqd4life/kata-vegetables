import styles from "./Logo.module.scss";

const Logo = () => {
    return (
        <a href={"#"} className={styles.logo}>
            <span className={styles.vegetable}>Vegetable</span>
            <span className={styles.shop}>SHOP</span>
        </a>
    );
};

export default Logo;