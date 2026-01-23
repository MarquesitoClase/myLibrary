import React from "react";

function TarjetasOnePiece({ imagen, nombre, rol, tripulacion, frutaDelDiablo, descripcion }) {
  return (
    <div className="tarjeta-onepiece">
      <img src={imagen} alt={nombre} className="tarjeta-onepiece-img" />
      <h2 className="tarjeta-onepiece-nombre">{nombre}</h2>
      <p className="tarjeta-onepiece-rol">Rol: {rol}</p>
      <p className="tarjeta-onepiece-tripulacion">Tripulación: {tripulacion}</p>
      <p className="tarjeta-onepiece-fruta">Fruta del Diablo: {frutaDelDiablo}</p>
      <p className="tarjeta-onepiece-descripcion">{descripcion}</p>
    </div>
  );
}

export default TarjetasOnePiece;