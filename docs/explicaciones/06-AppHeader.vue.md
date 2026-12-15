# 06 · `src/components/AppHeader.vue`

## La lógica
Es la franja blanca de arriba: logo, nombre de la clínica y quién ha entrado. No cambia nada ni avisa de nada. Solo recibe un usuario y lo muestra.

## Con qué se conecta
- **Lo usa** `App.vue`, que le da el `utilizator`.
- **Lee** `logo.png`.

## Línea por línea

```vue
  1  <script setup>
  2  import logo from "../assets/logo.png"
  3
  4  defineProps({ utilizator: { type: Object, required: true } })
  5
  6  const numeRol = {
  7    proprietar: "Proprietar",
  8    medic: "Medic veterinar",
  9    asistent: "Asistent",
 10    receptioner: "Recepție",
 11    admin: "Admin",
 12  }
 13  </script>
```

- **Línea 1:** Empieza el JavaScript.
- **Línea 2:** Trae la imagen del logo.
- **Línea 4:** Declara que necesita recibir un usuario. Es un objeto (una ficha) y es obligatorio.
- **Línea 6:** Un diccionario: del nombre interno del rol al texto que se enseña.
- **Líneas 7–11:** Una línea por rol. Por ejemplo, `receptioner` se muestra como «Recepție».
- **Líneas 12–13:** Cierran el diccionario y el JavaScript.

```vue
 15  <template>
 16    <header class="flex items-center gap-3 border-b border-line bg-white px-4 py-3 md:px-6">
 17      <img :src="logo" alt="" class="size-8 md:size-10" />
 18      <p class="mr-auto text-xl text-accent md:text-2xl">Clinica Veterinară</p>
 19
 20      <span class="flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent">
 21        {{ utilizator.prenume[0] }}{{ utilizator.nume[0] }}
 22      </span>
 23      <div class="hidden md:block">
 24        <p>{{ utilizator.prenume }} {{ utilizator.nume }}</p>
 25        <p class="text-sm text-hint">{{ numeRol[utilizator.rol] }}</p>
 26      </div>
 27    </header>
 28  </template>
```

- **Línea 15:** Empieza la parte visual.
- **Línea 16:** La franja: elementos en fila, centrados en vertical, con fondo blanco y una línea debajo.
- **Línea 17:** El logo: 32 px en el móvil y 40 px en pantallas grandes.
- **Línea 18:** El nombre de la clínica. `mr-auto` ocupa el espacio libre, y así empuja al usuario hacia la derecha.
- **Línea 20:** Un círculo verde suave con el contenido centrado.
- **Línea 21:** Las iniciales. `prenume[0]` es la primera letra del nombre y `nume[0]` la del apellido. Para Ana Popescu: «AP».
- **Línea 22:** Cierra el círculo.
- **Línea 23:** La caja del nombre. `hidden md:block`: en el móvil no se ve porque no cabe; en pantallas grandes, sí.
- **Línea 24:** Nombre y apellido.
- **Línea 25:** El rol. Busca en el diccionario `numeRol` el texto que corresponde al rol del usuario.
- **Líneas 26–28:** Cierran la caja, la cabecera y la parte visual.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
