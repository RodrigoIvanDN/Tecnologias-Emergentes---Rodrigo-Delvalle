export default function App() {
  return (
    <>
      <header className="app-header">
        <div className="container d-flex align-items-center gap-2 py-3">
          <span className="app-mark" aria-hidden="true">ME</span>
          <span className="fw-semibold">MiniERP</span>
        </div>
      </header>
      <main className="container">
        <section className="login-panel card shadow-sm" aria-labelledby="login-title">
          <div className="card-body p-4 p-sm-5">
            <h1 className="h3 mb-4" id="login-title">Iniciar sesión</h1>
            <form onSubmit={(event) => event.preventDefault()}>
              <label className="form-label" htmlFor="email">Correo electrónico</label>
              <input className="form-control mb-3" id="email" name="email" type="email" autoComplete="username" required />

              <label className="form-label" htmlFor="password">Contraseña</label>
              <input className="form-control mb-4" id="password" name="password" type="password" autoComplete="current-password" required />

              <button className="btn btn-primary w-100" type="submit">Entrar</button>
            </form>
          </div>
        </section>
      </main>
    </>
  )
}
