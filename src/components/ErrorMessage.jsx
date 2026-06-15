function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-message" role="alert">
      <p>{message}</p>

      {onRetry && (
        <button onClick={onRetry} className="btn-retry" type="button">
          Reintentar
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;