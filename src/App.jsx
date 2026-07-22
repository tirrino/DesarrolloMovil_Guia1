import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Personajes from "./pages/Personajes";
import Armas from "./pages/Armas";
import Enemigos from "./pages/Enemigos";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Personajes />} />
          <Route path="/armas" element={<Armas />} />
          <Route path="/enemigos" element={<Enemigos />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
