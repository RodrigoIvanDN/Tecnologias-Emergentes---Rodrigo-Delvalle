# Lab 10 · Introducción a React

Lista de tareas hecha con React, TypeScript y Vite a partir del proyecto del laboratorio. Permite agregar tareas, marcarlas como completadas, volver a dejarlas pendientes y eliminarlas.

## Cómo ejecutar

```bash
npm ci
npm run dev
```

Abrí la dirección que muestra Vite en la terminal. Para compilar el proyecto, ejecutá `npm run build`.

## Parte 1 · Mejoras

- **Componentes.** `TaskInput` controla el formulario y envía el texto al componente principal. `TaskList` muestra las tareas con los controles para completar y eliminar. `App` administra la lista.
- **Contador de pendientes.** `App` cuenta las tareas cuya propiedad `done` es falsa. El número cambia al agregar, completar, reabrir o eliminar tareas.

## Parte 2 · Opción A, useEffect y un custom hook

`useLocalStorage` recibe una clave y un valor inicial. Al montar la aplicación, usa la función inicializadora de `useState` para leer el valor guardado y convertirlo de JSON a un arreglo. Si falta el valor o el JSON no se puede leer, inicia con un arreglo vacío.

El `useEffect` vuelve a guardar el arreglo como JSON cuando cambia la lista. `App` usa la clave `lab10-tasks`, por lo que las tareas y su estado se recuperan al recargar la página en el mismo navegador y origen.

## Demo en GitHub Pages

[Ver la lista de tareas](https://rodrigoivandn.github.io/Tecnologias-Emergentes---Rodrigo-Delvalle/Lab%20React/dist/)

El repositorio publica desde la raíz de `main`. La carpeta `dist` contiene la versión compilada con rutas relativas.
