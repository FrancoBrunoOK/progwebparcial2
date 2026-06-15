import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import LoadingMessage from "../components/LoadingMessage.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { usePosts } from "../hooks/usePosts.js";

function PostDetailPage() {
  const { id } = useParams();
  const { obtenerDetallePost } = usePosts();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarDetalle = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await obtenerDetallePost(id);
        setPost(data);
      } catch (error) {
        setError("No se pudo cargar el detalle del post solicitado.");
      } finally {
        setLoading(false);
      }
    };

    cargarDetalle();
  }, [id, obtenerDetallePost]);

  if (loading) {
    return <LoadingMessage text="Cargando detalle..." />;
  }

  if (error || !post) {
    return (
      <main className="container">
        <ErrorMessage message={error || "No se encontró el post solicitado."} />

        <Link to="/" className="btn-back">
          Volver al listado
        </Link>
      </main>
    );
  }

  return (
    <main className="container">
      <article className="detail-card">
        <span className="post-badge">Publicación #{post.id}</span>

        <h1 className="detail-title">{post.title}</h1>

        <p className="detail-body">{post.body}</p>

        <div className="detail-actions">
          <Link to="/" className="btn-back">
            Volver al listado
          </Link>

          <Link
            to={`/editar/${post.id}`}
            className="btn-edit detail-edit-link"
          >
            Editar post
          </Link>
        </div>
      </article>
    </main>
  );
}

export default PostDetailPage;