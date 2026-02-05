import { useState, useEffect } from "react"
import Personaje from "../Personaje/personaje.jsx"

const URLS = {
    todos: "https://hp-api.onrender.com/api/characters"
};

export default function ListaPersonajes() {
    const [personajes, setPersonajes] = useState([]);

    useEffect(() => {
        async function obtenerPersonajes() {
            try {
                const respuesta = await fetch(URLS.todos);
                if (!respuesta.ok) throw new Error(`Error al obtener los personajes: ${respuesta.status}`);
                const datos = await respuesta.json();
                setPersonajes(datos);
            } catch (err) {
                console.error(err);
                setPersonajes([]);
            }
        }

        obtenerPersonajes();
    }, []);

    return (
        <div className="lista-personajes">
            {personajes.map((personaje) => (
                <Personaje
                    key={personaje.name}
                    nombre={personaje.name}
                    imagen={personaje.image}
                    alias={personaje.alternate_names}
                    genero={personaje.gender}
                    nacimiento={personaje.yearOfBirth}
                    varita={personaje.wand?.wood}
                    casa={personaje.house}
                />
            ))}
        </div>
    );
}