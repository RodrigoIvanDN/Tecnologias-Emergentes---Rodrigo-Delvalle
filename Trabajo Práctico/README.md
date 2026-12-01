# MiniERP · Inventario

Frontend en JavaScript con React, Vite y Bootstrap. Permite iniciar sesión y listar, crear, editar y eliminar productos de MiniERP.

## Levantar la API

Cloná el [backend del profesor](https://github.com/Piuliss/mini-erp) en una carpeta aparte. Con Docker y Docker Compose disponibles, ejecutá:

```powershell
git clone https://github.com/Piuliss/mini-erp.git
cd mini-erp
docker compose up --build
```

La API queda en el puerto 8000. El Compose del backend carga datos de prueba al iniciar. Podés usar un usuario local de esos datos o crear uno con `docker compose exec web python manage.py createsuperuser`.

## Levantar el frontend

Desde la carpeta `Trabajo Práctico`, con Node.js 22.12 o posterior:

```powershell
npm ci
npm run dev
```

Abrí la dirección que muestra Vite. El proxy de Vite envía las solicitudes de `/api` a `http://127.0.0.1:8000`.

## Archivos principales

- `src/App.jsx` inicia y cierra la sesión y muestra el menú.
- `src/api.js` envía las solicitudes HTTP y agrega el token cuando corresponde.
- `src/Inventory.jsx` muestra los productos paginados y permite eliminarlos.
- `src/ProductForm.jsx` usa el mismo formulario para crear y editar.

Para verificar el flujo, iniciá sesión y creá un producto de prueba con nombre, precio y stock. Editalo, recargá la página para comprobar el cambio y después eliminalo. `npm run build` comprueba que el frontend se puede compilar.
