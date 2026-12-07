import styles from "./Navbar.module.css";

function Navbar({page, onPageChange}) {
    return(
        <nav className={styles.navBar}>
            <img src="src/assets/logoWebBlanco.png" alt="" width="80"/>
            <ul>
                <li onClick={() => onPageChange("home")}>Películas</li>
                <li onClick={() => onPageChange("favoritos")}>Favoritos</li>
            </ul>
        </nav>
    )
    
}

export default Navbar