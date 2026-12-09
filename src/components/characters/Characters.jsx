import styles from "./Characters.module.css";

import {
    UserRound,
    UsersRound,
    CalendarDays,
    Eye,
    Palette
} from "lucide-react";

function Characters({ characters }) {

    if (characters.length === 0) {
        return <p>No hay personajes disponibles.</p>;
    }

    return (
        <section className={styles.charactersList}>

            {characters.map(character => (

                <article
                    className={styles.characterCard}
                    key={character.id}
                >

                    {/* CABECERA DEL PERSONAJE */}
                    <div className={styles.characterHeader}>

                        <div className={styles.characterAvatar}>
                            <UserRound size={28} strokeWidth={1.5} />
                        </div>

                        <h3>{character.name}</h3>

                    </div>

                    {/* INFORMACIÓN DEL PERSONAJE */}
                    <div className={styles.characterInfo}>

                        <p>
                            <UsersRound size={18} />
                            <strong>Género</strong>
                            <span>{character.gender}</span>
                        </p>

                        <p>
                            <CalendarDays size={18} />
                            <strong>Edad</strong>
                            <span>{character.age}</span>
                        </p>

                        <p>
                            <Eye size={18} />
                            <strong>Ojos</strong>
                            <span>{character.eye_color}</span>
                        </p>

                        <p>
                            <Palette size={18} />
                            <strong>Pelo</strong>
                            <span>{character.hair_color}</span>
                        </p>

                    </div>

                </article>

            ))}

        </section>
    );
}

export default Characters;