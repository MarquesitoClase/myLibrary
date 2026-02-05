export default function Personaje({
    nombre,
    imagen,
    alias,
    genero,
    nacimiento,
    varita,
    casa
}) {
    const aliasFinal = !alias || alias.length === 0 ? ["sin alias"] : alias;
    const nacimientoFinal = nacimiento || "sin datos";
    const varitaFinal = varita || "sin datos";

    const generoFinal =
        genero === "male" ? "hombre" :
            genero === "female" ? "mujer" :
                genero;

    const casaFinal = {
        Gryffindor: "🦁",
        Slytherin: "🐍",
        Hufflepuff: "🦡",
        Ravenclaw: "🦅"
    }[casa] || casa;

    return (
        <div className="Personaje">
            <h2>{nombre}</h2>
            <img src={imagen} alt={nombre} />
            <p><strong>Alias:</strong> {aliasFinal.join(", ")}</p>
            <p><strong>Género:</strong> {generoFinal}</p>
            <p><strong>Nacimiento:</strong> {nacimientoFinal}</p>
            <p><strong>Varita:</strong> {varitaFinal}</p>
            <p><strong>Casa:</strong> {casaFinal}</p>
        </div>
    );
}
