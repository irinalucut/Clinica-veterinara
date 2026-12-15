# 00 · Conceptos básicos

Lee esto primero. No hace falta memorizarlo: vuelve aquí cuando una palabra no te suene.

## 1. Qué es un programa y qué es una página web

Un **programa** es una lista de instrucciones escritas en un texto. El ordenador las sigue al pie de la letra, normalmente de arriba abajo.

Una página web se escribe con tres lenguajes. Piensa en una casa:

| Lenguaje | En la casa | En la página |
|---|---|---|
| **HTML** | Las paredes y las habitaciones | Qué hay: títulos, botones, campos |
| **CSS** | La pintura y la decoración | Cómo se ve: colores, tamaños, posición |
| **JavaScript** | La electricidad | Qué hace: qué pasa al pulsar un botón |

El **navegador** (Chrome, Safari) lee los tres y dibuja la página.

**Vue** es una herramienta hecha con JavaScript. Su gran ventaja: cuando cambia un dato, Vue actualiza la página solo. **Vite** prepara los ficheros para el navegador. **Tailwind** nos da el CSS ya hecho, en forma de palabras cortas.

## 2. HTML: las etiquetas

Una **etiqueta** abre con `<p>` y cierra con `</p>`. Lo de en medio es su contenido:

```html
<p class="text-hint">Hola</p>
```

`class="text-hint"` es un **atributo**: un dato extra de la etiqueta. Algunas etiquetas no tienen contenido y se cierran solas: `<img />`.

Las que usa este proyecto:

| Etiqueta | Qué es |
|---|---|
| `div` | Una caja sin significado, para agrupar cosas |
| `span` | Como `div`, pero para un trozo pequeño de texto |
| `header`, `nav`, `main`, `section` | Cajas con significado: cabecera, menú, contenido principal, sección |
| `h1`, `h2` | Título principal y título secundario |
| `p` | Un párrafo |
| `img` | Una imagen |
| `ul`, `li` | Una lista y cada uno de sus elementos |
| `dl`, `dt`, `dd` | Una lista de parejas: `dt` es el nombre («Vârstă») y `dd` el valor («6 ani») |
| `table`, `thead`, `tbody`, `tr`, `th`, `td` | Tabla, su cabecera, su cuerpo, una fila, una celda de título, una celda normal |
| `form` | Un formulario |
| `label` | El nombre de un campo. Al pulsarlo, se activa el campo |
| `input` | Un campo para escribir |
| `textarea` | Un campo de varias líneas |
| `select`, `option` | Una lista desplegable y cada opción |
| `button` | Un botón. `type="submit"` envía el formulario; `type="button"` no |
| `fieldset`, `legend` | Un grupo de campos y su título |

## 3. JavaScript: las piezas

### Variables
Una **variable** es una caja con un nombre donde guardas un dato.
```js
const nume = "Rex"
let ani = 6
```
- `const`: la caja siempre guarda lo mismo.
- `let`: puedes cambiar lo que hay dentro.
- El signo `=` significa «guarda esto aquí». No significa «es igual».

### Tipos de datos
| Tipo | Ejemplo | Nota |
|---|---|---|
| Texto | `"Rex"` | Siempre entre comillas |
| Número | `30` | Sin comillas |
| Sí o no | `true`, `false` | Verdadero o falso |
| Nada | `null`, `undefined` | `null`: vacío a propósito. `undefined`: no existe |

`""` es un texto vacío. Ojo: `"1"` (texto) y `1` (número) **no** son iguales.

### Texto con huecos
Con comillas invertidas puedes meter datos dentro de un texto:
```js
`${ani} ani`   // "6 ani"
```

### Objetos
Un **objeto** es una ficha con varios datos, cada uno con su nombre:
```js
const animal = { id: 1, nume: "Rex", specie: "câine" }
animal.nume      // "Rex": el punto significa «el dato llamado…»
animal["nume"]   // lo mismo; los corchetes sirven cuando el nombre está en una variable
```

### Listas (arrays)
Una **lista** guarda varias cosas en orden, entre corchetes:
```js
const nume = ["Rex", "Luna", "Coco"]
nume[0]        // "Rex": ¡se empieza a contar en 0!
nume.length    // 3: cuántas hay
nume.push("Bella")   // añade una al final
```
Con un texto también funciona: `"Rex"[0]` es `"R"`.

### Funciones
Una **función** es una receta con nombre. Se escribe una vez y se usa muchas:
```js
function suma(a, b) {
  return a + b
}
suma(2, 3)   // 5
```
- `a` y `b` son los **parámetros**: los ingredientes.
- `return` es el resultado. Al llegar a `return`, la función termina.
- Definir la función no la ejecuta. Se ejecuta al escribir su nombre con paréntesis.

La misma función se puede escribir de otras dos formas:
```js
const suma = function (a, b) { return a + b }
const suma = (a, b) => a + b
```
La última es una **función flecha**. Lee `=>` como «devuelve».

### Trabajar con listas
Todas reciben una función flecha que se prueba con cada elemento:

| Instrucción | Pregunta que responde | Devuelve |
|---|---|---|
| `lista.find((x) => …)` | ¿Cuál es el primero que cumple esto? | Un elemento, o `undefined` |
| `lista.filter((x) => …)` | ¿Cuáles cumplen esto? | Otra lista |
| `lista.some((x) => …)` | ¿Hay alguno que cumpla esto? | `true` o `false` |
| `lista.map((x) => …)` | ¿Cómo queda cada uno transformado? | Otra lista, igual de larga |
| `lista.sort((a, b) => …)` | ¿En qué orden van? | La lista ordenada |

Ejemplo: `animale.find((a) => a.id === 3)` mira cada animal, lo llama `a`, y devuelve el que tiene el `id` 3.

### Comparar y decidir
| Símbolo | Significa |
|---|---|
| `===` | es igual a |
| `!==` | es distinto de |
| `<` `>` `<=` `>=` | menor, mayor, menor o igual, mayor o igual |
| `&&` | y (se cumplen las dos cosas) |
| `\|\|` | o (se cumple al menos una) |
| `!` | no (da la vuelta: `!true` es `false`) |

```js
if (ani === 0) return "sub 1 an"      // si…, entonces…
ani === 1 ? "1 an" : "muchos"         // ¿se cumple? lo primero : si no, lo segundo
```
`||` también sirve para dar un valor de reserva: `a || b` es «`a`, y si está vacío, `b`».

Cuando se pregunta «¿se cumple?» sobre un dato, estos cuentan como **no**: `""`, `0`, `null`, `undefined`, `false`. Cualquier otro texto, número, objeto o lista cuenta como **sí**.

### Copiar con tres puntos
```js
{ ...animal, id: 9 }   // copia todos los datos de animal y pone id: 9
```

### Importar y exportar
Cada fichero está aislado. Para compartir algo:
```js
export function azi() { … }                    // en timp.js: «esto lo pueden usar otros»
import { azi } from "../utils/timp.js"         // en otro fichero: «tráeme azi»
```
En la dirección, `./` es «esta misma carpeta» y `../` es «sube una carpeta».

### Comentarios
Lo que va después de `//`, o entre `/* */`, o entre `<!-- -->` en HTML, es una nota para personas. El ordenador la ignora.

## 4. Vue: las piezas

### Componente
Un **componente** es una pieza de la página con su propio fichero `.vue`, como un bloque de Lego. Tiene dos partes:
```vue
<script setup>
// JavaScript: los datos y lo que hace
</script>

<template>
  <!-- HTML: lo que se ve -->
</template>
```
Un componente se usa como una etiqueta: `<StatusBadge />`. El que lo usa es el **padre**; el usado es el **hijo**.

### `ref`: un dato vigilado
```js
const ecran = ref("animale")
ecran.value = "program"
```
Una variable normal puede cambiar sin que la página se entere. `ref` mete el dato en una caja que Vue vigila: al cambiar, la página se redibuja sola.
- En el `<script>` se abre la caja con `.value`.
- En el `<template>` se escribe sin `.value`; Vue la abre por ti.

### `computed`: un dato calculado
```js
const rol = computed(() => utilizator.value.rol)
```
Es como una fórmula de Excel: se recalcula sola cuando cambia lo que usa. También se lee con `.value`.

### Props: datos que bajan del padre al hijo
```vue
<StatusBadge :status="programare.status" />     <!-- el padre da el dato -->
```
```js
defineProps({ status: { type: String, required: true } })   // el hijo dice qué espera
```
- `type`: qué tipo de dato es (`String` texto, `Number` número, `Boolean` sí/no, `Array` lista, `Object` ficha).
- `required: true`: es obligatorio. `default`: el valor si no te dan ninguno.
- El hijo puede leer la prop, pero **no cambiarla**.

### Emits: avisos que suben del hijo al padre
```js
const emit = defineEmits(["checkin"])   // el hijo declara qué avisos puede dar
emit("checkin", 3)                      // da el aviso, con el dato 3
```
```vue
<AppointmentRow @checkin="faCheckin" />  <!-- el padre: cuando llegue, ejecuta faCheckin -->
```
Es como un timbre: el hijo llama y el padre decide qué hacer.

### `defineModel`: bajar y subir a la vez
Une una prop y un emit. El padre escribe `v-model:ecran="ecran"`; el hijo, `const ecran = defineModel("ecran")`. Si el hijo lo cambia, cambia también en el padre.

`defineProps`, `defineEmits` y `defineModel` no se importan: Vue ya los conoce.

### Lo especial del template
| Se escribe | Significa |
|---|---|
| `{{ animal.nume }}` | Escribe aquí el valor de ese dato |
| `:class="…"` | Con dos puntos, lo de las comillas es **código** que se calcula. Sin ellos, es texto fijo |
| `@click="…"` | Al hacer clic, ejecuta esto. Con `@` se escucha un suceso |
| `@change="…"` | Cuando cambia el valor de un campo |
| `@submit.prevent="…"` | Al enviar el formulario. `.prevent` evita que el navegador recargue la página |
| `v-if`, `v-else-if`, `v-else` | Si…, si no pero…, si no. Lo que no se cumple ni siquiera está en la página |
| `v-for="a of animale"` | Repite esta etiqueta por cada elemento de la lista, y llámalo `a` |
| `:key="a.id"` | El «DNI» de cada repetición, para que Vue no las confunda |
| `v-model="email"` | Une un campo y una variable: si escribes, cambia la variable; si cambia la variable, cambia el campo |
| `v-model.trim` | Igual, pero quita los espacios de los extremos |
| `<slot />` | Un hueco que rellena el padre |

En el template, `animalAles` se escribe `:animal-ales`. Es el mismo nombre: HTML no distingue mayúsculas, así que se separa con guiones.

## 5. Tailwind: el diccionario de clases

Cada palabra dentro de `class="…"` aplica un cambio visual pequeño. Aquí están todas las del proyecto.

**Los números.** En tamaños y espacios, 1 vale 4 píxeles: `p-4` son 16 px y `h-12` son 48 px. Entre corchetes va la medida exacta: `text-[15px]`.

**Espacio.** `p-…` es el espacio por dentro y `m…` por fuera. La letra siguiente dice el lado: `t` arriba, `b` abajo, `l` izquierda, `r` derecha, `x` los dos lados, `y` arriba y abajo.

| Clase | Efecto |
|---|---|
| `p-…` `px-…` `py-…` `pt-…` `pb-…` `pr-…` | Espacio por dentro |
| `mt-…` | Espacio por fuera, arriba |
| `mr-auto` `mt-auto` `mx-auto` | Ocupa el espacio que sobre: empuja lo siguiente a la derecha; empuja hacia abajo; centra |
| `gap-…` `gap-y-…` | Separación entre los elementos de un grupo |

**Tamaño.**

| Clase | Efecto |
|---|---|
| `h-…` `w-…` `size-…` | Alto, ancho, y los dos a la vez |
| `w-full` `w-auto` `w-fit` | Todo el ancho; el natural; justo lo que ocupa el contenido |
| `min-h-screen` | Como mínimo, la altura de la pantalla |
| `max-w-…` | Ancho máximo |
| `min-w-0` | Puede encogerse en lugar de salirse de la pantalla |

**Colocación.**

| Clase | Efecto |
|---|---|
| `block` `hidden` `table-cell` | Se ve como bloque; no se ve; se ve como celda de tabla |
| `flex` | Pone los elementos en fila |
| `flex-col` `flex-row` | En columna; en fila |
| `flex-wrap` | Si no caben, pasan a la línea siguiente |
| `flex-1` `flex-none` `shrink-0` | Crece hasta llenar el espacio; mantiene su tamaño; no se encoge |
| `items-center` `items-start` `items-end` | Alinea en vertical (en una fila): centro, arriba, abajo |
| `justify-center` `justify-between` `justify-end` | Reparte en horizontal (en una fila): centro, a los extremos, a la derecha |
| `grid` `grid-cols-…` `col-span-…` | Cuadrícula; cuántas columnas; cuántas columnas ocupa uno |
| `fixed` `static` | Pegado a la pantalla aunque te desplaces; normal |
| `inset-x-0` `bottom-0` | Pegado a los dos lados; pegado abajo |
| `overflow-hidden` | Recorta lo que se salga |

**Texto.**

| Clase | Efecto |
|---|---|
| `text-xs` `text-sm` `text-base` `text-xl` `text-2xl` | Tamaño: 12, 14, 16, 20 y 24 px |
| `text-left` `text-center` | Alineado a la izquierda; centrado |
| `font-normal` | Sin negrita |
| `uppercase` `underline` `line-through` | Mayúsculas; subrayado; tachado |
| `whitespace-nowrap` `wrap-break-word` | No parte el texto en dos líneas; parte las palabras muy largas |

**Color.** Delante, dónde se aplica: `text-` (letra), `bg-` (fondo), `border-` (borde). Detrás, el color. Los nuestros están en `style.css`: `page`, `accent`, `accent-soft`, `ink`, `muted`, `hint`, `line`, `field`. Además: `white` (blanco), `transparent` (transparente) y `red-700` (rojo oscuro). `accent-accent` pinta de nuestro verde la casilla de marcar.

**Bordes y otros.**

| Clase | Efecto |
|---|---|
| `border` `border-t` `border-b` `border-r` `border-y` | Línea de 1 px: alrededor, arriba, abajo, derecha, arriba y abajo |
| `border-t-3` `border-l-3` `border-t-0` | Línea de 3 px arriba; de 3 px a la izquierda; sin línea arriba |
| `rounded-lg` `rounded-xl` `rounded-full` | Esquinas redondeadas: 8 px, 12 px, círculo o cápsula |
| `cursor-pointer` `cursor-not-allowed` | El ratón es una mano; es una señal de prohibido |
| `opacity-50` | Medio transparente |

**Prefijos: «solo cuando…».**

| Prefijo | Solo cuando… |
|---|---|
| `md:` `lg:` `xl:` | la pantalla mide al menos 768, 1024 o 1280 px |
| `hover:` | el ratón está encima |
| `disabled:` | el botón está desactivado |
| `placeholder:` | es el texto gris de ejemplo de un campo vacío |
| `first-letter:` | es la primera letra |

Lo que no lleva prefijo vale para todos los tamaños. Por eso `h-12 w-full md:w-auto` se lee: «ocupa todo el ancho, pero desde 768 px solo lo necesario».

## 6. Atributos de accesibilidad

No cambian lo que se ve. Los usan los lectores de pantalla de las personas ciegas.

- `alt=""`: descripción de una imagen. Vacía significa «es un adorno».
- `aria-label`: nombre de una zona.
- `aria-current="page"`: esta es la página actual.
- `aria-pressed`: este botón está elegido.
- `role="alert"` y `role="status"`: si aparece texto aquí, léelo en voz alta (urgente y normal).
