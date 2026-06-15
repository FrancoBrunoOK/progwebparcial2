function AboutPage() {
  return (
    <main className="container">
      <section className="detail-card">
        <span className="post-badge">Parcial React</span>

        <h1 className="detail-title">Acerca del proyecto</h1>

        <p className="detail-body">
          Esta SPA fue desarrollada con React y Vite para consumir la API
          pública JSONPlaceholder y resolver operaciones CRUD sobre el recurso
          posts.
        </p>

        <p className="detail-body">
          La aplicación usa React Router para la navegación, Context API y
          useReducer para administrar el estado global, hooks personalizados
          para reutilizar lógica y useRef para enfocar automáticamente el primer
          campo del formulario.
        </p>
      </section>
    </main>
  );
}

export default AboutPage;