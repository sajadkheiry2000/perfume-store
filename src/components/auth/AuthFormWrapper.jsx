function AuthFormWrapper({ title, subtitle, children }) {
  return (
    <section className="auth-page">
      <div className="container">
        <div className="auth-card">
          <h1>{title}</h1>
          {subtitle && <p className="text-muted">{subtitle}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
export default AuthFormWrapper;
