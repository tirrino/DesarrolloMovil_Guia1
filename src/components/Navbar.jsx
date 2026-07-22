import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1>Wiki God of War III</h1>
      <div className="nav-links">
        <Link to="/">Personajes</Link>
        <Link to="/armas">Armas</Link>
        <Link to="/enemigos">Enemigos</Link>
      </div>
    </nav>
  );
}
