# 08 · `src/components/RoleMenu.vue`

## La lógica
Es el menú. Mira el rol y enseña solo los botones de ese rol:

| Rol | Botones |
|---|---|
| `proprietar` | Animalele mele, Programare nouă |
| `medic` | Programul zilei |
| `receptioner` | Programul zilei, Programare nouă |
| Todos | Deconectare |

En el móvil es una barra pegada abajo. En pantallas grandes es una columna a la izquierda. Es el mismo menú: solo cambian las clases.

## Con qué se conecta
- **Lo usa** `App.vue`, que le da el `rol` y la pantalla actual (`ecran`).
- **Usa** `ButonMeniu.vue` para cada botón.
- **Cambia** `ecran`, y el cambio llega a `App` gracias a `defineModel`.
- **Avisa** `deconecteaza` para salir.

## Línea por línea

```vue
  1  <script setup>
  2  import ButonMeniu from "./ButonMeniu.vue"
  3
  4  defineProps({ rol: { type: String, required: true } })
  5  const emit = defineEmits(["deconecteaza"])
  6
  7  // Two-way: a click changes the screen that App.vue keeps
  8  const ecran = defineModel("ecran", { type: String, required: true })
  9  </script>
```

- **Línea 1:** Empieza el JavaScript.
- **Línea 2:** Trae el botón del menú. `./` significa «en esta misma carpeta».
- **Línea 4:** Declara que recibe el rol, un texto obligatorio.
- **Línea 5:** Declara el aviso `deconecteaza`.
- **Línea 7:** Comentario: va en los dos sentidos; un clic cambia la pantalla que guarda `App`.
- **Línea 8:** Une `ecran` con el de `App`. Si aquí cambia, allí también.
- **Línea 9:** Termina el JavaScript.

```vue
 11  <template>
 12    <!-- Phone: bar at the bottom. From md up: menu on the left. -->
 13    <nav
 14      aria-label="Meniu"
 15      class="fixed inset-x-0 bottom-0 flex border-t border-line bg-white md:static md:w-60 md:shrink-0 md:flex-col md:gap-1 md:border-t-0 md:border-r md:p-3"
 16    >
 17      <p class="hidden px-3 py-2 text-xs text-hint md:block">MENIU</p>
```

- **Línea 11:** Empieza la parte visual.
- **Línea 12:** Comentario: en el móvil, barra abajo; desde `md`, menú a la izquierda.
- **Línea 13:** Empieza la zona del menú.
- **Línea 14:** Su nombre para lectores de pantalla.
- **Línea 15:** En el móvil: `fixed inset-x-0 bottom-0`, pegado abajo de lado a lado. En grande: `md:static md:w-60 md:flex-col`, una columna normal de 240 px.
- **Línea 16:** Termina la etiqueta de apertura.
- **Línea 17:** La palabra «MENIU». Solo se ve en pantallas grandes.

```vue
 18      <ButonMeniu v-if="rol === 'proprietar'" :activ="ecran === 'animale'" @click="ecran = 'animale'">
 19        Animalele mele
 20      </ButonMeniu>
 21      <ButonMeniu
 22        v-if="rol === 'medic' || rol === 'receptioner'"
 23        :activ="ecran === 'program'"
 24        @click="ecran = 'program'"
 25      >
 26        Programul zilei
 27      </ButonMeniu>
 28      <ButonMeniu
 29        v-if="rol === 'proprietar' || rol === 'receptioner'"
 30        :activ="ecran === 'programare'"
 31        @click="ecran = 'programare'"
 32      >
 33        Programare nouă
 34      </ButonMeniu>
 35      <!-- md:mt-auto pushes it to the bottom of the menu -->
 36      <ButonMeniu class="md:mt-auto" @click="emit('deconecteaza')">Deconectare</ButonMeniu>
 37    </nav>
 38  </template>
```

- **Línea 18:** Botón solo para propietarios. Está activo si la pantalla actual es `animale`. Al pulsarlo, cambia la pantalla a `animale`.
- **Líneas 19–20:** El texto que va en el hueco (`slot`) del botón, y el cierre.
- **Línea 21:** Empieza el segundo botón.
- **Línea 22:** Se ve si el rol es médico **o** recepción.
- **Línea 23:** Está activo si la pantalla es `program`.
- **Línea 24:** Al pulsarlo, cambia a `program`.
- **Líneas 25–27:** Termina la apertura, el texto y el cierre.
- **Línea 28:** Empieza el tercer botón.
- **Línea 29:** Se ve si el rol es propietario **o** recepción.
- **Líneas 30–31:** Está activo en `programare`, y lleva a esa pantalla.
- **Líneas 32–34:** Termina la apertura, el texto y el cierre.
- **Línea 35:** Comentario: `md:mt-auto` lo empuja al fondo del menú.
- **Línea 36:** «Deconectare». No tiene `v-if`, así que lo ven todos. No cambia de pantalla: avisa a `App`.
- **Líneas 37–38:** Cierran el menú y la parte visual.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
