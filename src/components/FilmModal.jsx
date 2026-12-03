import { useEffect, useRef } from "react";


function FilmModal ({film, onClose}){
    const modalref = useRef(null);

    useEffect (()=> {
        modalref.current.showModal();

        return ()=> modalref.current?.close();
    }, []);

    return (
        <dialog ref={modalref}
        className="film-modal"
        onCancel ={(event)=> {
            event.preventDefault();
            onClose();
        }}
        aria-label={film.title}
        >
            <button className="close-modal" onClick={onClose}>X</button>
            <p><strong>Director: </strong>{film.director}</p>
            <p><strong>Productor: </strong>{film.producer}</p>
            <p><strong>Descripción: </strong>{film.description}</p>

        </dialog>
    )
}

export default FilmModal;