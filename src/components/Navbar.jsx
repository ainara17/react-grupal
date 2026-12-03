
function Navbar({page, onPageChange}) {
    return(
        <nav>
            <ul>
                <li onClick={() => onPageChange("home")}>Películas</li>
                <li onClick={() => onPageChange("favoritos")}>Favoritos</li>
            </ul>
        </nav>
    )
    
}

export default Navbar