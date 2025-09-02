function Error({ title, message }) {
  return (
    <div className="error-box">
      <div className="error-icon">⚠️</div>
      <div className="error-content">
        <h2>{title}</h2>
        <p>{message}</p>
      </div>
    </div>
  );
}

export default Error;
