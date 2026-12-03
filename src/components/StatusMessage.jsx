/** Loading spinner. */
export function Loader() {
  return (
    <div className="status" role="status" aria-live="polite">
      <div className="spinner" />
      <p>Fetching the latest weather…</p>
    </div>
  );
}

/** Error box. Props: message */
export function ErrorMessage({ message }) {
  return (
    <div className="status status--error" role="alert">
      <span aria-hidden="true">⚠️</span>
      <p>{message}</p>
    </div>
  );
}
