import ListaPersonajes from "../ListaPersonajes/ListaPersonajes";

export default function Personaje({ nombre, imagen, alias, genero, nacimiento, varita, casa }) {
    if (!alias || alias.length === 0) alias = ["sin alias"];
    if (!nacimiento) nacimiento = "sin datos";
    if (!varita) varita = "sin datos";
    if (genero === "male") genero = "hombre";
    if (genero === "female") genero = "mujer";
    if (casa === "Gryffindor") casa = "🦁";
    if (casa === "Slytherin") casa = "🐍";
    if (casa === "Hufflepuff") casa = "🦡";
    if (casa === "Ravenclaw") casa = "🦅";

    return (
        <div className="grid-personajes">
            {ListaPersonajes.mapersonaje => (
            <div className="Personaje">
                <h2>{nombre}</h2>
                <img src={imagen} alt={nombre} />
                <p><strong>Alias:</strong> {alias.join(", ")}</p>
                <p><strong>Género:</strong> {genero}</p>
                <p><strong>Nacimiento:</strong> {nacimiento}</p>
                <p><strong>Varita:</strong> {varita}</p>
                <p><strong>Casa:</strong> {casa}</p>
            </div>)
}
        </div>
    );
}