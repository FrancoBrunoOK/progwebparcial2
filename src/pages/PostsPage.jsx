import PostCard from "../components/PostCard.jsx";
import LoadingMessage from "../components/LoadingMessage.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { usePosts } from "../hooks/usePosts.js";

function PostsPage() {
  const { posts, loading, error, cargarPosts, borrarPost } = usePosts();

  const handleDelete = async (id) => {
    const confirmado = window.confirm(`¿Querés eliminar el post #${id}?`);

    if (!confirmado) {
      return;
    }

    try {
      await borrarPost(id);
    } catch (error) {
      alert("No se pudo eliminar el post. Intentá nuevamente.");
    }
  };

  return (
    <main className="container">
      <header className="page-header">
        <h1>Publicaciones</h1>
        <p>Listado de posts obtenidos desde JSONPlaceholder.</p>
      </header>

      {loading && <LoadingMessage text="Cargando publicaciones..." />}

      {!loading && error && (
        <ErrorMessage message={error} onRetry={cargarPosts} />
      )}

      {!loading && !error && posts.length === 0 && (
        <section className="empty-state">
          <h2>No hay publicaciones para mostrar.</h2>
          <p>Creá un nuevo post para verlo en el listado.</p>
        </section>
      )}

      {!loading && !error && posts.length > 0 && (
        <section className="posts-grid">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onDelete={handleDelete}
            />
          ))}
        </section>
      )}
    </main>
  );
}

export default PostsPage;