# 02 · `src/main.js`

## La lógica
Es el botón de encendido. Se ejecuta una sola vez, al abrir la página. Coge el componente principal, `App.vue`, y lo coloca en la caja vacía de `index.html`.

## Con qué se conecta
- **Lo pone en marcha** `index.html`.
- **Trae** los estilos (`style.css`), los iconos y `App.vue`.
- **Coloca** `App.vue` en la caja `#app`.

## Línea por línea

```js
  1  import { createApp } from 'vue'
  2  import './style.css'
  3  import 'bootstrap-icons/font/bootstrap-icons.css'
  4  import App from './App.vue'
  5
  6  createApp(App).mount('#app')
```

- **Línea 1:** Trae de Vue la función `createApp`, que sirve para crear una aplicación.
- **Línea 2:** Trae nuestros colores y Tailwind. No lleva nombre ni llaves porque solo queremos que se cargue.
- **Línea 3:** Carga una colección de iconos (Bootstrap Icons). Ahora mismo ninguna pantalla los usa, pero están listos.
- **Línea 4:** Trae nuestro componente principal y lo llama `App`.
- **Línea 6:** Son dos pasos seguidos. `createApp(App)` crea la aplicación a partir de `App`. `.mount('#app')` la coloca en la página. `#` significa «el elemento cuyo `id` es…», así que busca la caja `id="app"`.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
