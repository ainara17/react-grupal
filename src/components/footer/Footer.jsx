import styles from "./Footer.module.css";

function Footer() {
    return (
            <footer className={styles.footer}>
      <div className={styles.container}>

        <div className={styles.brand}>
          <h3>El MAPA de Ghibli</h3>
          <p>
            Tu espacio para descubrir, explorar y disfrutar
            del mundo del cine.
          </p>
        </div>

        <div className={styles.info}>
          <h4>Sobre el proyecto</h4>
          <p>
            Aplicación desarrollada para los amantes del cine,
            donde puedes descubrir películas y gestionar
            tus favoritas.
          </p>
        </div>

        <div className={styles.info}>
          <h4>Datos cinematográficos</h4>
          <p>
            Información sobre películas, estrenos,
            géneros y valoraciones.
          </p>
        </div>

      </div>

      <div className={styles.bottom}>
        <p>© 2026 El MAPA de Ghibli. Todos los derechos reservados.</p>
        <span>Hecho con pasión por el cine 🎬</span>
      </div>
    </footer>
    )
}

export default Footer;