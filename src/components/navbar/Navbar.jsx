import styles from "./Navbar.module.css";

function Navbar({ page, onPageChange }) {
    return (
        <nav className={styles.navBar}>

            <div className={styles.navBarBackground}></div>

            <div className={styles.navBarContent}>
                <img src="src/assets/logos/logoWebBlanco.png" alt="" width="80" />

                <ul>
                    <li onClick={() => onPageChange("home")}>
                        Películas
                    </li>

                    <li onClick={() => onPageChange("favoritos")}>
                        Favoritos
                    </li>
                </ul>
            </div>

        </nav>
    );
}

export default Navbar;