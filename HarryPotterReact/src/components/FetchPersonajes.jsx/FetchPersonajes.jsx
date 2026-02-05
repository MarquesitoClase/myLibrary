import {useState, useEffect} from react;
import Personaje from "../Personaje/personaje.jsx";

useEffect(() => {
    async function obtenerPersonajes() {
        const [personajes, setPersonajes] = useState([]);

        try {
            const respuesta = await fetch("https://hp-api.onrender.com/api/characters");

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
    <div>
        {personajes.map((personaje, index) => (
            <Personaje key={index}
                nombre={personaje.name}
                imagen={personaje.image}
                alias={personaje.alternate_names}
                genero={personaje.gender}
                nacimiento={personaje.birthDate}
                varita={personaje.wand}
                casa={personaje.house}
            />
        ))}
    </div>
)