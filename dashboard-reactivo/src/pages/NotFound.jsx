import { Link } from "react-router";

function NotFound() {
  return (
    <div className="notfound-container">

      <div className="notfound-content">

        <span className="notfound-icon">
          ⚠️
        </span>

        <h1>404</h1>

        <h2>Página no encontrada</h2>

        <p>
          Lo sentimos, la página que estás buscando no existe
          o ha sido movida.
        </p>

        <Link to="/" className="primary-button">
          ← Volver a la Landing Page
        </Link>

      </div>

    </div>
  );
}

export default NotFound;