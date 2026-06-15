function PostForm({
  formData = { title: "", body: "" },
  error,
  loading,
  esEdicion,
  titleInputRef,
  onChange,
  onSubmit,
  onCancel
}) {
  return (
    <form onSubmit={onSubmit} className="post-form">
      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="title">Título</label>
        <input
          ref={titleInputRef}
          type="text"
          id="title"
          name="title"
          value={formData.title || ""}
          onChange={onChange}
          disabled={loading}
          placeholder="Escribí el título del post"
        />
      </div>

      <div className="form-group">
        <label htmlFor="body">Contenido</label>
        <textarea
          id="body"
          name="body"
          rows="7"
          value={formData.body || ""}
          onChange={onChange}
          disabled={loading}
          placeholder="Escribí el contenido del post"
        />
      </div>

      <div className="form-actions">
        <button
          type="button"
          onClick={onCancel}
          className="btn-cancel"
          disabled={loading}
        >
          Cancelar
        </button>

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading
            ? "Guardando..."
            : esEdicion
              ? "Guardar cambios"
              : "Crear post"}
        </button>
      </div>
    </form>
  );
}

export default PostForm;