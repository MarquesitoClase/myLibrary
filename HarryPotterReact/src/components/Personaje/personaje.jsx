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
}
