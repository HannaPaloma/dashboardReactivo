import { Link } from "react-router";

function LandingPage() {
  const beneficios = [
    {
      id: 1,
      icono: "📚",
      titulo: "Organiza tus actividades",
      descripcion:
        "Mantén todas tus tareas académicas organizadas en un solo lugar."
    },
    {
      id: 2,
      icono: "⏱️",
      titulo: "Administra tu tiempo",
      descripcion:
        "Consulta tus pendientes y lleva un mejor control de tus actividades."
    },
    {
      id: 3,
      icono: "📊",
      titulo: "Visualiza tu progreso",
      descripcion:
        "Consulta cuántas tareas tienes registradas y administra tus pendientes."
    }
  ];

  return (
    <div className="landing-container">

      <header className="navbar">
        <Link to="/" className="logo">
          Task<span>Flow.</span>
        </Link>

        <nav className="nav-links">
          <Link to="/" className="nav-item">
            Inicio
          </Link>

          <Link to="/login" className="nav-button">
            Iniciar sesión →
          </Link>
        </nav>
      </header>

      <main>
        <section className="hero">

          <div className="hero-content">

            <span className="hero-tag">
              ✨ ORGANIZA TU VIDA ACADÉMICA
            </span>

            <h1>
              Tus tareas,
              <br />
              <span>tu organización.</span>
            </h1>

            <p>
              Administra tus actividades académicas de manera sencilla.
              Organiza tus pendientes, registra nuevas tareas y mantén
              el control de tus actividades desde un solo lugar.
            </p>

            <div className="hero-buttons">

              <Link to="/login" className="primary-button">
                Comenzar ahora →
              </Link>

              <a href="#beneficios" className="secondary-button">
                Conocer más
              </a>

            </div>

          </div>

          <div className="hero-visual">

            <div className="visual-card">

              <div className="visual-header">
                <span>Mi organización</span>
                <span className="status-dot">●</span>
              </div>

              <div className="visual-icon">✓</div>

              <h3>Todo bajo control</h3>

              <p>
                Organiza tus pendientes y trabaja en tus objetivos.
              </p>

              <div className="visual-progress">
                <div></div>
              </div>

              <small>Tu espacio de productividad</small>

            </div>

          </div>

        </section>

        <section className="benefits" id="beneficios">

          <div className="section-heading">

            <span>¿QUÉ OFRECEMOS?</span>

            <h2>Una forma más sencilla de organizarte</h2>

            <p>
              Herramientas diseñadas para facilitar tu organización diaria.
            </p>

          </div>

          <div className="benefit-grid">

            {beneficios.map((item) => (
              <article className="benefit-card" key={item.id}>

                <div className="benefit-icon">
                  {item.icono}
                </div>

                <h3>{item.titulo}</h3>

                <p>{item.descripcion}</p>

              </article>
            ))}

          </div>

        </section>
      </main>

      <footer className="footer">
        <p>
          © 2026 TaskFlow. Proyecto académico desarrollado en React.
        </p>
      </footer>

    </div>
  );
}

export default LandingPage;