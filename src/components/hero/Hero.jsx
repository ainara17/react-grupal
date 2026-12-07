import styles from "./Hero.module.css";

import tren from "../../assets/hero/tren.svg";
import estela from "../../assets/hero/estela.webp";
import logo from "../../assets/logos/logoBlancoGhibli.png";

// Configuración de las ondas del agua.
// [posición X, posición Y, ancho, retraso]

const ondas = [
    ["12%", "20%", "19%", "-1s"],
    ["44%", "45%", "26%", "-4s"],
    ["78%", "64%", "17%", "-2s"],
    ["29%", "82%", "22%", "-6s"],
    ["68%", "12%", "15%", "-5s"],
];

// Configuración de las gotas de agua.
// [posición X, retraso, desplazamiento X, desplazamiento Y, escala]

const gotas = [
    ["3%", "-.2s", "160%", "-220%", 0.7],
    ["7%", "-.7s", "260%", "-380%", 1],
    ["12%", "-.4s", "350%", "-160%", 0.6],
    ["26%", "-.1s", "220%", "-310%", 0.85],
    ["39%", "-.6s", "320%", "-200%", 0.65],
    ["51%", "-.3s", "380%", "-330%", 1],
    ["73%", "-.8s", "190%", "-220%", 0.75],
    ["90%", "-.5s", "400%", "-150%", 0.55],
];

function Hero() {
    return (
        <section
            className={styles.escena}
            aria-label="Studio Ghibli"
        >
            {/* Ondas del agua */}
            <div className={styles.agua} aria-hidden="true">
                {ondas.map(([x, y, ancho, retraso]) => (
                    <i
                        key={x}
                        className={styles.onda}
                        style={{
                            "--x": x,
                            "--y": y,
                            "--w": ancho,
                            "--delay": retraso,
                        }}
                    />
                ))}
            </div>

            {/* Iluminación ambiental */}
            <div className={styles.luz} aria-hidden="true" />

            {/* Tren animado */}
            <div className={styles.viaje} aria-hidden="true">
                <div className={styles.tren}>

                    {/* Vagón y reflejo */}
                    <div className={styles.vagon}>
                        <div className={styles.suspension}>
                            <img
                                className={styles.cuerpo}
                                src={tren}
                                alt=""
                            />

                            <div className={styles.reflejo}>
                                <img src={tren} alt="" />
                            </div>
                        </div>
                    </div>

                    {/* Efectos del movimiento */}
                    <div className={styles.efectos}>

                        {/* Estela principal */}
                        <div className={styles.estela}>
                            <img src={estela} alt="" />
                        </div>

                        {/* Estela secundaria */}
                        <div
                            className={`${styles.estela} ${styles["estela-secundaria"]}`}
                        >
                            <img src={estela} alt="" />
                        </div>

                        {/* Gotas de agua */}
                        <div className={styles.gotas}>
                            {gotas.map(([x, retraso, dx, dy, escala]) => (
                                <i
                                    key={x}
                                    style={{
                                        "--x": x,
                                        "--d": retraso,
                                        "--dx": dx,
                                        "--dy": dy,
                                        "--s": escala,
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Contenido principal */}
            <div className={styles.contenido}>
                <img src={logo} alt="Studio Ghibli" />
            </div>

           
        </section>
    );
}

export default Hero;