function LoadingMessage({ text = "Cargando..." }) {
  return (
    <div className="spinner-container" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>{text}</p>
    </div>
  );
}

export default LoadingMessage;