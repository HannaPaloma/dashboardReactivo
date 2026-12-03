import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router";

function Dashboard() {
  const navigate = useNavigate();

  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState("");
  const [error, setError] = useState("");

  
  useEffect(() => {
    if (sessionStorage.getItem("autenticado") !== "true") {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (nuevaTarea.trim() === "") {
      setError("Escribe una tarea antes de agregarla.");
      return;
    }

    const tareaObjeto = {
      id: Date.now() + Math.random(),
      nombre: nuevaTarea.trim(),
      fecha: new Date().toLocaleDateString("es-MX")
    };

    
    setTareas((tareasAnteriores) => [
      ...tareasAnteriores,
      tareaObjeto
    ]);

    setNuevaTarea("");
    setError("");
  };

  
  const eliminarTarea = (id) => {
    setTareas((tareasAnteriores) =>
      tareasAnteriores.filter((tarea) => tarea.id !== id)
    );
  };

  
  const cerrarSesion = () => {
    sessionStorage.removeItem("autenticado");

    setTareas([]);

    navigate("/login", { replace: true });
  };

  
  if (sessionStorage.getItem("autenticado") !== "true") {
    return null;
  }

  return (
    <div className="dashboard-layout">

      

      <aside className="sidebar">

        <Link to="/" className="logo sidebar-logo">
          Task<span>Flow.</span>
        </Link>

        <div className="sidebar-profile">

          <div className="profile-avatar">
            A
          </div>

          <div>
            <strong>Administrador</strong>
            <small>Cuenta académica</small>
          </div>

        </div>

        <nav className="sidebar-nav">

          <span className="sidebar-label">
            MENÚ PRINCIPAL
          </span>

          <a href="#inicio" className="sidebar-link active">
            <span>▦</span>
            Dashboard
          </a>

          <a href="#tareas" className="sidebar-link">
            <span>✓</span>
            Mis tareas
          </a>

        </nav>

        <div className="sidebar-bottom">

          <button
            className="logout-button"
            onClick={cerrarSesion}
          >
            <span>↪</span>
            Cerrar sesión
          </button>

        </div>

      </aside>


     

      <main className="dashboard-main" id="inicio">

        <header className="dashboard-header">

          <div>

            <span className="dashboard-date">
              ESPACIO DE TRABAJO
            </span>

            <h1>Mi Dashboard</h1>

            <p>
              Administra y organiza tus actividades académicas.
            </p>

          </div>

          <div className="header-avatar">
            A
          </div>

        </header>


  

        <section className="welcome-banner">

          <div>

            <span>BIENVENIDO DE NUEVO</span>

            <h2>¡Hola, Administrador! 👋</h2>

            <p>
              Mantén tus actividades organizadas y continúa avanzando.
            </p>

          </div>

          <div className="welcome-decoration">
            ✦
          </div>

        </section>


        

        <section className="stats-grid">

          <article className="stat-card">

            <div className="stat-icon blue">
              ✓
            </div>

            <div>
              <span>Tareas registradas</span>

              <h2>{tareas.length}</h2>

              <small>Total de actividades</small>
            </div>

          </article>


          <article className="stat-card">

            <div className="stat-icon purple">
              ◷
            </div>

            <div>
              <span>Tareas pendientes</span>

              <h2>{tareas.length}</h2>

              <small>Actividades por realizar</small>
            </div>

          </article>


          <article className="stat-card">

            <div className="stat-icon green">
              +
            </div>

            <div>
              <span>Estado del sistema</span>

              <h2 className="online-text">
                Activo
              </h2>

              <small>Sesión iniciada correctamente</small>
            </div>

          </article>

        </section>


        

        <section className="tasks-section" id="tareas">

          <div className="tasks-heading">

            <div>

              <span className="dashboard-date">
                ORGANIZACIÓN
              </span>

              <h2>Mis actividades</h2>

              <p>
                Agrega nuevas tareas o elimina las que ya no necesites.
              </p>

            </div>

            <span className="task-counter">
              {tareas.length} tareas
            </span>

          </div>


          

          <form
            className="task-form"
            onSubmit={handleSubmit}
          >

            <input
              type="text"
              placeholder="Escribe una nueva tarea..."
              value={nuevaTarea}
              onChange={(e) => {
                setNuevaTarea(e.target.value);
                setError("");
              }}
              aria-label="Nueva tarea"
            />

            <button type="submit">
              + Agregar tarea
            </button>

          </form>


          

          {error && (
            <div className="error-message task-error" role="alert">
              ⚠️ {error}
            </div>
          )}


          

          <div className="task-list">

            {tareas.length === 0 ? (

              <div className="empty-state">

                <div className="empty-icon">
                  📋
                </div>

                <h3>No tienes tareas registradas</h3>

                <p>
                  Agrega tu primera actividad para comenzar a organizarte.
                </p>

              </div>

            ) : (

              tareas.map((tarea) => (

                <article className="task-item" key={tarea.id}>

                  <div className="task-check">
                    ✓
                  </div>

                  <div className="task-information">

                    <h3>{tarea.nombre}</h3>

                    <span>
                      Registrada el {tarea.fecha}
                    </span>

                  </div>

                  <button
                    className="delete-button"
                    onClick={() => eliminarTarea(tarea.id)}
                    type="button"
                    aria-label={`Eliminar tarea ${tarea.nombre}`}
                  >
                    Eliminar
                  </button>

                </article>

              ))

            )}

          </div>

        </section>


        <footer className="dashboard-footer">

          <p>
            TaskFlow © 2026 | Panel de administración
          </p>

          <span>
            Sistema funcionando correctamente ●
          </span>

        </footer>

      </main>

    </div>
  );
}

export default Dashboard;