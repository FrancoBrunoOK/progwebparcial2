import { Link, NavLink } from "react-router-dom";
import { useTema } from "../hooks/useTema.js";

function Navbar() {
  const { tema, toggleTema } = useTema();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Parcial Web II
        </Link>

        <div className="navbar-menu">
          <NavLink to="/" className="navbar-link">
            Inicio
          </NavLink>

          <NavLink to="/nuevo" className="navbar-link btn-navbar-new">
            + Nuevo Post
          </NavLink>

          <NavLink to="/acerca" className="navbar-link">
            Acerca
          </NavLink>

          <button
            onClick={toggleTema}
            className="btn-theme-toggle"
            type="button"
          >
            {tema === "claro" ? "Modo oscuro" : "Modo claro"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;