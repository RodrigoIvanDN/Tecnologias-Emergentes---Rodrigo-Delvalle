import { useEffect, useState } from "react";
import { api } from "./api.js";

export default function ProductForm({
  product,
  token,
  onSaved,
  onCancel,
  onExpired,
}) {
  const [categories, setCategories] = useState(null);
  const [categoriesError, setCategoriesError] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      try {
        const options = [];
        let page = 1;
        let hasNext = true;

        while (hasNext) {
          const data = await api(`/api/inventory/categories/?page=${page}`, {
            token,
            signal: controller.signal,
          });
          options.push(...data.results);
          hasNext = Boolean(data.next);
          page += 1;
        }

        if (!controller.signal.aborted) setCategories(options);
      } catch (requestError) {
        if (controller.signal.aborted) return;

        if (requestError.status === 401) {
          onExpired();
        } else {
          setCategoriesError(
            "No se pudieron cargar las categorías. Cerrá el formulario y volvé a abrirlo.",
          );
        }
      }
    }

    loadCategories();
    return () => controller.abort();
  }, [token, onExpired]);

  async function saveProduct(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("name").trim();
    if (!name) {
      setError("Escribí un nombre para el producto.");
      return;
    }

    const body = {
      name,
      sku: form.get("sku").trim() || null,
      category_id: Number(form.get("category")) || null,
      price: form.get("price"),
      stock_quantity: Number(form.get("stock")),
      description: form.get("description").trim(),
    };

    setError("");
    setSaving(true);

    try {
      const url = product.id
        ? `/api/inventory/products/${product.id}/`
        : "/api/inventory/products/";
      await api(url, { token, method: product.id ? "PATCH" : "POST", body });
      onSaved(Boolean(product.id));
    } catch (requestError) {
      if (requestError.status === 401) {
        onExpired();
      } else if (requestError.details?.sku) {
        setError("El SKU ya está en uso o no es válido.");
      } else {
        setError(
          "No se pudo guardar el producto. Revisá los datos e intentá de nuevo.",
        );
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="card shadow-sm" aria-labelledby="product-form-title">
      <div className="card-body p-3 p-sm-4">
        <h2 className="h4 mb-4" id="product-form-title">
          {product.id ? "Editar producto" : "Nuevo producto"}
        </h2>
        {categoriesError && (
          <p className="alert alert-danger" role="alert">
            {categoriesError}
          </p>
        )}
        {error && (
          <p className="alert alert-danger" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={saveProduct}>
          <fieldset disabled={saving}>
            <div className="row g-3 mb-4">
              <div className="col-md-8">
                <label className="form-label" htmlFor="product-name">
                  Nombre
                </label>
                <input
                  className="form-control"
                  id="product-name"
                  name="name"
                  maxLength={200}
                  defaultValue={product.name}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label" htmlFor="product-sku">
                  SKU
                </label>
                <input
                  className="form-control"
                  id="product-sku"
                  name="sku"
                  maxLength={50}
                  defaultValue={product.sku ?? ""}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="product-category">
                  Categoría
                </label>
                {categories ? (
                  <select
                    key="categories-ready"
                    className="form-select"
                    id="product-category"
                    name="category"
                    defaultValue={product.category?.id ?? ""}
                  >
                    <option value="">Sin categoría</option>
                    {categories.map((category) => (
                      <option value={category.id} key={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <select
                    className="form-select"
                    id="product-category"
                    disabled
                  >
                    <option>
                      {categoriesError
                        ? "Categorías no disponibles"
                        : "Cargando categorías…"}
                    </option>
                  </select>
                )}
              </div>
              <div className="col-sm-6 col-md-3">
                <label className="form-label" htmlFor="product-price">
                  Precio
                </label>
                <input
                  className="form-control"
                  id="product-price"
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  max="99999999.99"
                  defaultValue={product.price}
                  required
                />
              </div>
              <div className="col-sm-6 col-md-3">
                <label className="form-label" htmlFor="product-stock">
                  Stock
                </label>
                <input
                  className="form-control"
                  id="product-stock"
                  name="stock"
                  type="number"
                  step="1"
                  min="0"
                  max="2147483647"
                  defaultValue={product.stock_quantity ?? 0}
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="product-description">
                  Descripción
                </label>
                <textarea
                  className="form-control"
                  id="product-description"
                  name="description"
                  rows="3"
                  defaultValue={product.description}
                />
              </div>
            </div>

            <div className="d-flex gap-2">
              <button
                className="btn btn-primary"
                type="submit"
                disabled={!categories}
              >
                {saving ? "Guardando…" : "Guardar producto"}
              </button>
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={onCancel}
              >
                Cancelar
              </button>
            </div>
          </fieldset>
        </form>
      </div>
    </section>
  );
}
