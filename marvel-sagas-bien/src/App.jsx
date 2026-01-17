import Hero from "./components/hero/hero";
import Villain from "./components/enemies/villain";

function App() {
  return (
    <div className="App">
      {/* HEROES */}
      <Hero
        nombre="Iron Man"
        poder="Tecnología avanzada y armadura"
        saga="Avengers"
        imagen="/img/ironman.png"
      />
      <Hero
        nombre="Spider-Man"
        poder="Sentido arácnido y agilidad"
        saga="Spider-Man"
        imagen="/img/ironman.png"
      />
      <Hero
        nombre="Hulk"
        poder="Fuerza sobrehumana"
        saga="Avengers"
        imagen="img/ironman.png"
      />

      {/* VILLANOS */}
      <Villain
        nombre="Thanos"
        poder="Guantelete del Infinito"
        saga="Avengers"
        imagen="/img/ironman.png"
      />
      <Villain
        nombre="Green Goblin"
        poder="Tecnología y armas"
        saga="Spider-Man"
        imagen="/img/ironman.png"
      />
      <Villain
        nombre="Abomination"
        poder="Fuerza sobrehumana"
        saga="Hulk"
        imagen="/img/ironman.png"
      />
    </div>
  );
}

export default App;
