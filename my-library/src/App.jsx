import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar.jsx"
import Home from "./pages/home.jsx"
import Libros from "./pages/libros.jsx"
import Ubicacion from "./pages/ubicacion.jsx"

function App() {
  return (
    <>
      <Navbar />

      <main className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/libros" element={<Libros />} />
          <Route path="/ubicacion" element={<Ubicacion />} />
        </Routes>
      </main>
    </>
  )
}

export default App