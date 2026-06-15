import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import PostsPage from "./pages/PostsPage.jsx";
import PostDetailPage from "./pages/PostDetailPage.jsx";
import PostFormPage from "./pages/PostFormPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import { useTema } from "./hooks/useTema.js";

function App() {
  const { tema } = useTema();

  return (
    <div className={`app app-${tema}`}>
      <Navbar />

      <Routes>
        <Route path="/" element={<PostsPage />} />
        <Route path="/posts/:id" element={<PostDetailPage />} />
        <Route path="/nuevo" element={<PostFormPage />} />
        <Route path="/editar/:id" element={<PostFormPage />} />
        <Route path="/acerca" element={<AboutPage />} />

        <Route
          path="*"
          element={
            <main className="container">
              <section className="empty-state">
                <h1>Página no encontrada</h1>
                <p>La ruta solicitada no existe.</p>
              </section>
            </main>
          }
        />
      </Routes>
    </div>
  );
}

export default App;