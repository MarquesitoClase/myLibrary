import "./villain.css";

const Villain = ({ nombre, poder, saga, imagen }) => {
  return (
    <div className="villain card">
      <img src={imagen} alt={nombre} className="villain image" />
      <div className="villain info">
        <h2 className="villain name">{nombre}</h2>
        <p className="villain saga"><strong>Saga:</strong> {saga}</p>
        <p className="villain power"><strong>Poder:</strong> {poder}</p>
      </div>
    </div>
  );
};

export default Villain;