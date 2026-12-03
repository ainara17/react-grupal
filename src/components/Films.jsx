function Films({ filmList }) {

    return (
        <>
            {filmList.map(film => (
                <div className="film" key={film.id}>
                    <span>{film.title}</span>
                </div>
            ))}
        </>
    );
}

export default Films;
