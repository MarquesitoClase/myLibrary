import './App.css';
import TarjetasOnePiece from './components/tarjetaOnePiece/tarjetasOnePiece.jsx';

function App() {
  const personajes = [
    {
      imagen: '/img/lufffy.jfif',
      nombre: 'Monkey D. Luffy',
      rol: 'Capitán',
      tripulacion: 'Mugiwara',
      frutaDelDiablo: 'Gomu Gomu no Mi',
      descripcion: 'Sueña con ser el Rey de los Piratas y siempre protege a sus nakamas.',
    },
    {
      imagen: '/img/zoro.jfif',
      nombre: 'Roronoa Zoro',
      rol: 'Espadachín',
      tripulacion: 'Mugiwara',
      frutaDelDiablo: 'Ninguna',
      descripcion: 'Sueña con ser el mejor espadachín del mundo.',
    },
    {
      imagen: '/img/nami.jfif',
      nombre: 'Nami',
      rol: 'Navegante',
      tripulacion: 'Mugiwara',
      frutaDelDiablo: 'Ninguna',
      descripcion: 'Experta cartógrafa y amante del dinero.',
    },
    {
      imagen: '/img/sanji.jfif',
      nombre: 'Sanji',
      rol: 'Cocinero',
      tripulacion: 'Mugiwara',
      frutaDelDiablo: 'Ninguna',
      descripcion: 'Sueña con encontrar el All Blue.',
    },
    {
      imagen: '/img/chopper.jfif',
      nombre: 'Tony Tony Chopper',
      rol: 'Médico',
      tripulacion: 'Mugiwara',
      frutaDelDiablo: 'Hito Hito no Mi',
      descripcion: 'Es un reno adorable que puede hablar.',
    }
  ];

  return (
    <div className="tarjetas-onepiece-container">
      {personajes.map((p, index) => (
        <TarjetasOnePiece
          key={index}
          imagen={p.imagen}
          nombre={p.nombre}
          rol={p.rol}
          tripulacion={p.tripulacion}
          frutaDelDiablo={p.frutaDelDiablo}
          descripcion={p.descripcion}
        />
      ))}
    </div>
  );
}

export default App;