import { useEffect, useState } from "react";
import { api } from "./api.js";
import ProductForm from "./ProductForm.jsx";

const productsPath = "/api/inventory/products/";
const priceFormat = new Intl.NumberFormat("es-PY", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export default function Inventory({ token, onExpired }) {
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState("");
  const [actionError, setActionError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    async function loadProducts() {
      try {
        const data = await api(`${productsPath}?page=${page}`, {
          token,
          signal: controller.signal,
        });
        if (!controller.signal.aborted) setProducts(data);
      } catch (requestError) {
        if (controller.signal.aborted) return;

        if (requestError.status === 401) {
          onExpired();
        } else if (requestError.status === 404 && page > 1) {
          setPage(1);
        } else {
          setError("No se pudo cargar el inventario.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [token, page, reload, onExpired]);

  function productSaved(wasEditing) {
    setEditing(null);
    setNotice(wasEditing ? "Producto actualizado." : "Producto creado.");
    if (!wasEditing) setPage(1);
    setReload((value) => value + 1);
  }

  async function deleteProduct(product) {
    if (!window.confirm(`¿Eliminar «${product.name}» del inventario?`)) return;

    setDeleting(true);
    setNotice("");
    setActionError("");

    try {
      await api(`${productsPath}${product.id}/`, { token, method: "DELETE" });
      setNotice("Producto eliminado.");
      if (page > 1 && products.results.length === 1) setPage(page - 1);
      setReload((value) => value + 1);
    } catch (requestError) {
      if (requestError.status === 401) {
        onExpired();
      } else {
        setActionError("No se pudo eliminar el producto. Volvé a intentarlo.");
      }
    } finally {
      setDeleting(false);
    }
  }

  function openForm(product) {
    setActionError("");
    setNotice("");
    setEditing(product);
  }

  if (editing) {
    return (
      <div className="py-4 py-sm-5" id="inventario">
        <h1 className="h2 mb-4">Inventario</h1>
        <ProductForm
          product={editing}
          token={token}
          onSaved={productSaved}
          onCancel={() => setEditing(null)}
          onExpired={onExpired}
        />
      </div>
    );
  }

  return (
    <section className="py-4 py-sm-5" aria-labelledby="inventario">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h1 className="h2 mb-0" id="inventario">
          Inventario
        </h1>
        <button
          className="btn btn-primary"
          type="button"
          onClick={() => openForm({})}
          disabled={deleting}
        >
          Nuevo producto
        </button>
      </div>
      {notice && (
        <p className="alert alert-success" role="status">
          {notice}
        </p>
      )}
      {actionError && (
        <p className="alert alert-danger" role="alert">
          {actionError}
        </p>
      )}

      {loading ? (
        <p role="status">Cargando productos…</p>
      ) : error ? (
        <div className="alert alert-danger" role="alert">
          <p className="mb-2">{error}</p>
          <button
            className="btn btn-outline-danger btn-sm"
            type="button"
            onClick={() => setReload(reload + 1)}
          >
            Reintentar
          </button>
        </div>
      ) : (
        products && (
          <>
            <div className="card shadow-sm">
              <div
                className="table-responsive"
                role="region"
                aria-label="Tabla de productos"
                tabIndex={0}
              >
                <table className="table align-middle mb-0">
                  <caption className="visually-hidden">
                    Listado de productos
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Producto</th>
                      <th scope="col">SKU</th>
                      <th scope="col">Categoría</th>
                      <th scope="col" className="text-end">
                        Precio
                      </th>
                      <th scope="col" className="text-end">
                        Stock
                      </th>
                      <th scope="col" className="text-end">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.results.map((product) => (
                      <tr key={product.id}>
                        <th scope="row">{product.name}</th>
                        <td className="font-monospace small">
                          {product.sku || "—"}
                        </td>
                        <td>{product.category?.name || "—"}</td>
                        <td className="text-end">
                          {priceFormat.format(product.price)}
                        </td>
                        <td className="text-end">{product.stock_quantity}</td>
                        <td className="text-end text-nowrap">
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            type="button"
                            aria-label={`Editar ${product.name}`}
                            onClick={() => openForm(product)}
                            disabled={deleting}
                          >
                            Editar
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger ms-2"
                            type="button"
                            aria-label={`Eliminar ${product.name}`}
                            onClick={() => deleteProduct(product)}
                            disabled={deleting}
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                    {products.results.length === 0 && (
                      <tr>
                        <td
                          className="text-center text-secondary py-4"
                          colSpan={6}
                        >
                          Todavía no hay productos.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="card-footer bg-white d-flex flex-wrap align-items-center justify-content-between gap-2">
                <span className="small text-body-secondary">
                  {products.count} en total
                </span>
                {(products.previous || products.next) && (
                  <nav
                    className="d-flex align-items-center gap-2"
                    aria-label="Páginas del inventario"
                  >
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      type="button"
                      onClick={() => setPage(page - 1)}
                      disabled={!products.previous || deleting}
                    >
                      Anterior
                    </button>
                    <span className="small" aria-current="page">
                      {page}
                    </span>
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      type="button"
                      onClick={() => setPage(page + 1)}
                      disabled={!products.next || deleting}
                    >
                      Siguiente
                    </button>
                  </nav>
                )}
              </div>
            </div>
          </>
        )
      )}
    </section>
  );
}
