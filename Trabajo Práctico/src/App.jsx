import { useCallback, useState } from "react";
import { api } from "./api.js";
import Inventory from "./Inventory.jsx";

const sessionKey = "minierp-access-token";

export default function App() {
  const [token, setToken] = useState(() => sessionStorage.getItem(sessionKey));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function signIn(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError("");
    setLoading(true);

    try {
      const session = await api("/api/users/users/login/", {
        method: "POST",
        body: {
          email: form.get("email").trim(),
          password: form.get("password"),
        },
      });
      if (!session?.access_token)
        throw new Error("No se recibió el token de acceso.");
      sessionStorage.setItem(sessionKey, session.access_token);
      setToken(session.access_token);
    } catch (requestError) {
      setError(
        requestError.status === 400
          ? "Revisá tu correo y contraseña."
          : "No se pudo iniciar sesión. Verificá que MiniERP esté funcionando.",
      );
    } finally {
      setLoading(false);
    }
  }

  const expireSession = useCallback(() => {
    sessionStorage.removeItem(sessionKey);
    setToken(null);
    setError("Tu sesión venció. Volvé a iniciar sesión.");
  }, []);

  function signOut() {
    sessionStorage.removeItem(sessionKey);
    setToken(null);
  }

  return (
    <>
      <header className="app-header">
        <div className="container d-flex align-items-center gap-2 py-3">
          <span className="app-mark" aria-hidden="true">
            ME
          </span>
          <span className="fw-semibold">MiniERP</span>
          {token && (
            <nav
              className="ms-auto d-flex flex-wrap align-items-center gap-2 gap-sm-3"
              aria-label="Navegación principal"
            >
              <a className="link-light" href="#inventario" aria-current="page">
                Inventario
              </a>
              <button
                className="btn btn-outline-light btn-sm"
                type="button"
                onClick={signOut}
              >
                Cerrar sesión
              </button>
            </nav>
          )}
        </div>
      </header>
      <main className="container">
        {token ? (
          <Inventory token={token} onExpired={expireSession} />
        ) : (
          <section
            className="login-panel card shadow-sm"
            aria-labelledby="login-title"
          >
            <div className="card-body p-4 p-sm-5">
              <h1 className="h3 mb-4" id="login-title">
                Iniciar sesión
              </h1>
              {error && (
                <p className="alert alert-danger" role="alert">
                  {error}
                </p>
              )}
              <form onSubmit={signIn}>
                <label className="form-label" htmlFor="email">
                  Correo electrónico
                </label>
                <input
                  className="form-control mb-3"
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  required
                />

                <label className="form-label" htmlFor="password">
                  Contraseña
                </label>
                <input
                  className="form-control mb-4"
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                />

                <button
                  className="btn btn-primary w-100"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Ingresando…" : "Entrar"}
                </button>
              </form>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
