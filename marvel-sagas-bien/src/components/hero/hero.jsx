import "./hero.css";

const Hero = ({ nombre, poder, saga, imagen }) => {
  return (
    <div className="hero card">
      <img src={imagen} alt={nombre} className="hero image" />
      <div className="hero info">
        <h2 className="hero name">{nombre}</h2>
        <p className="hero saga"><strong>Saga:</strong> {saga}</p>
        <p className="hero power"><strong>Poder:</strong> {poder}</p>
      </div>
    </div>
  );
};

export default Hero;