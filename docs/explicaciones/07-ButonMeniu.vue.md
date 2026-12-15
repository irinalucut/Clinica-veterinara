# 07 · `src/components/ButonMeniu.vue`

## La lógica
Es **un** botón del menú. El menú tiene varios con el mismo aspecto; en lugar de copiar las clases en cada uno, están aquí una sola vez.

Tiene dos aspectos: normal y activo (verde, cuando su pantalla es la que se ve).

## Con qué se conecta
- **Lo usa** `RoleMenu.vue`, que le dice si está activo y qué texto lleva.
- El clic también lo pone `RoleMenu`. Vue pasa automáticamente ese `@click` al `<button>` de aquí dentro, aunque este fichero no lo mencione.

## Línea por línea

```vue
  1  <script setup>
  2  // activ: true when this button's screen is the one on the page
  3  defineProps({ activ: Boolean })
  4  </script>
```

- **Línea 1:** Empieza el JavaScript.
- **Línea 2:** Comentario: `activ` es verdadero cuando la pantalla de este botón es la que se ve.
- **Línea 3:** Declara que recibe `activ`, un sí o no. Si nadie se lo da, vale `false`.
- **Línea 4:** Termina el JavaScript.

```vue
  6  <template>
  7    <button
  8      type="button"
  9      class="flex-1 cursor-pointer border-t-3 px-1 py-3 text-sm md:flex-none md:border-t-0 md:border-l-3 md:px-3 md:text-left md:text-base"
 10      :class="activ ? 'border-accent bg-page text-accent' : 'border-transparent text-muted hover:bg-page'"
 11      :aria-current="activ ? 'page' : null"
 12    >
 13      <slot />
 14    </button>
 15  </template>
```

- **Línea 6:** Empieza la parte visual.
- **Línea 7:** Empieza el botón.
- **Línea 8:** Es un botón normal; no envía ningún formulario.
- **Línea 9:** Las clases fijas. En el móvil, la marca verde va arriba (`border-t-3`). En pantallas grandes, va a la izquierda (`md:border-l-3`).
- **Línea 10:** Las clases que cambian. ¿Está activo? Borde verde, fondo pálido y letra verde. ¿No? Borde transparente y letra gris.
- **Línea 11:** Para lectores de pantalla: si está activo, «esta es la página actual». Con `null`, el atributo no se pone.
- **Línea 12:** Termina la etiqueta de apertura.
- **Línea 13:** El hueco para el texto. Si `RoleMenu` escribe `<ButonMeniu>Deconectare</ButonMeniu>`, la palabra «Deconectare» aparece aquí.
- **Líneas 14–15:** Cierran el botón y la parte visual.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
