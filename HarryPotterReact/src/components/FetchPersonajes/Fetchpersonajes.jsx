import { useState, useEffect } from "react";

const URL = "https://hp-api.onrender.com/api/characters";

export default function FetchPersonajes() {
  const [personajes, setPersonajes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function obtenerPersonajes() {
      try {
        const respuesta = await fetch(URL);
        if (!respuesta.ok) throw new Error(`Error al obtener los personajes: ${respuesta.status}`);
        const datos = await respuesta.json();
        setPersonajes(datos);
      } catch (err) {
        console.error(err);
        setError(err.message);
        setPersonajes([]);
      } finally {
        setLoading(false);
      }
    }

    obtenerPersonajes();
  }, []);

  if (loading) return <p>Cargando personajes...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="lista-personajes">
      {personajes.map((p) => (
        <div key={p.name}>{p.name}</div>
      ))}
    </div>
  );
}