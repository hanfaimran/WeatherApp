// components/ErrorMessage.jsx
// Renders error messages from the API.
// Kept as a separate component so the styling is consistent everywhere we show errors.

function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div className="error-message" role="alert">
      <span className="error-message__icon">⚠️</span>
      <span>{message}</span>
    </div>
  );
}

export default ErrorMessage;
