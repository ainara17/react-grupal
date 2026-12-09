import styles from "./Navbar.module.css";

function Navbar({ page, onPageChange }) {
    return (
        <nav className={styles.navBar}>

            <div className={styles.navBarBackground}></div>

            <div className={styles.navBarContent}>
                <img onClick={() => onPageChange("home")} src="src/assets/logos/logoWebBlanco.svg" alt="" width="80" />

                <ul>
                    <li onClick={() => onPageChange("home")}>
                        PELICULAS
                    </li>

                    <li onClick={() => onPageChange("favoritos")}>
                        FAVORITOS
                    </li>
                </ul>
            </div>

        </nav>
    );
} 

export default Navbar;