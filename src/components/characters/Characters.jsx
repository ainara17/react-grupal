import styles from "./Characters.module.css";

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

                    <h3>{character.name}</h3>

                    <p>Género: {character.gender}</p>

                    <p>Edad: {character.age}</p>

                    <p>Color de ojos: {character.eye_color}</p>

                    <p>Color de pelo: {character.hair_color}</p>

                </article>

            ))}

        </section>
    );
}

export default Characters;