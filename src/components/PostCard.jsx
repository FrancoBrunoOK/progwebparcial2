import { Link } from "react-router-dom";

function PostCard({ post, onDelete }) {
  const excerpt =
    post.body.length > 90
      ? `${post.body.substring(0, 90).trim()}...`
      : post.body;

  return (
    <article className="post-card">
      <div className="post-card-content">
        <span className="post-badge">ID #{post.id}</span>
        <h2 className="post-card-title">{post.title}</h2>
        <p className="post-card-excerpt">{excerpt}</p>
      </div>

      <div className="post-card-actions">
        <Link to={`/posts/${post.id}`} className="btn-view">
          Ver detalle
        </Link>

        <Link to={`/editar/${post.id}`} className="btn-edit">
          Editar
        </Link>

        <button
          onClick={() => onDelete(post.id)}
          className="btn-delete"
          type="button"
        >
          Borrar
        </button>
      </div>
    </article>
  );
}

export default PostCard;