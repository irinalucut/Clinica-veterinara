# Guías del código, explicadas desde cero

Aquí hay una guía por cada fichero de código de la aplicación. Están escritas para alguien que nunca ha programado.

## Cómo leerlas

1. Empieza por [00-conceptos-basicos.md](00-conceptos-basicos.md). Explica las palabras que usan todas las demás.
2. Sigue el orden de la tabla: cada guía se apoya en las anteriores.
3. Ten abierto al lado el fichero de código. Los números de línea son los mismos.

Si cambias el código, los números de línea de su guía dejarán de coincidir.

| Guía | Fichero | Qué es, en una frase |
|---|---|---|
| [01](01-index.html.md) | `index.html` | La página vacía donde se coloca la aplicación |
| [02](02-main.js.md) | `src/main.js` | El botón de encendido |
| [03](03-style.css.md) | `src/style.css` | Los colores y la letra |
| [04](04-App.vue.md) | `src/App.vue` | El cerebro: guarda los datos y elige la pantalla |
| [05](05-LoginForm.vue.md) | `src/components/LoginForm.vue` | La página para entrar |
| [06](06-AppHeader.vue.md) | `src/components/AppHeader.vue` | La cabecera |
| [07](07-ButonMeniu.vue.md) | `src/components/ButonMeniu.vue` | Un botón del menú |
| [08](08-RoleMenu.vue.md) | `src/components/RoleMenu.vue` | El menú de cada rol |
| [09](09-timp.js.md) | `src/utils/timp.js` | Herramientas para fechas y horas |
| [10](10-programari.js.md) | `src/data/programari.js` | Las citas de prueba (y los demás datos) |
| [11](11-AnimaleleMele.vue.md) | `src/components/AnimaleleMele.vue` | Pantalla «Animalele mele» |
| [12](12-AnimalCard.vue.md) | `src/components/AnimalCard.vue` | La tarjeta de un animal |
| [13](13-AnimalForm.vue.md) | `src/components/AnimalForm.vue` | El formulario para añadir un animal |
| [14](14-ProgramareNoua.vue.md) | `src/components/ProgramareNoua.vue` | Pantalla «Programare nouă» |
| [15](15-ProgramulZilei.vue.md) | `src/components/ProgramulZilei.vue` | Pantalla «Programul zilei» |
| [16](16-AppointmentRow.vue.md) | `src/components/AppointmentRow.vue` | La fila de una cita |
| [17](17-StatusBadge.vue.md) | `src/components/StatusBadge.vue` | La etiqueta de color del estado |

## El mapa: quién usa a quién

```
index.html
└─ main.js ── style.css
   └─ App.vue ······················ guarda el usuario, los animales y las citas
      ├─ LoginForm.vue ············· si nadie ha entrado
      ├─ AppHeader.vue
      ├─ RoleMenu.vue
      │  └─ ButonMeniu.vue
      ├─ AnimaleleMele.vue
      │  ├─ AnimalCard.vue ········· una por animal
      │  └─ AnimalForm.vue
      ├─ ProgramareNoua.vue
      └─ ProgramulZilei.vue
         └─ AppointmentRow.vue ····· una por cita
            └─ StatusBadge.vue

utils/timp.js → lo usan AnimalCard, AnimalForm, ProgramareNoua, ProgramulZilei y programari.js
data/*.js     → los usan App, LoginForm, ProgramareNoua y ProgramulZilei
```

## El viaje de una cita, de principio a fin

Es la mejor historia para entender cómo se conecta todo.

1. Irina escribe su email en `LoginForm`. Este la encuentra en `utilizatori.js` y avisa a `App`.
2. `App` guarda quién ha entrado. Como el rol es `proprietar`, `RoleMenu` enseña sus botones.
3. Irina pulsa «Programare nouă». `App` cambia la pantalla a `ProgramareNoua`.
4. Rellena el formulario. `ProgramareNoua` comprueba que la hora está libre.
5. Al confirmar, `ProgramareNoua` avisa a `App` y le entrega la cita.
6. `App` la añade a su lista, con un número (`id`) y el estado `ceruta`.
7. Irina sale y entra la doctora. `App` le da a `ProgramulZilei` la misma lista, filtrada para ella.
8. `ProgramulZilei` crea una `AppointmentRow` para la cita, y esta usa `StatusBadge` para escribir «Cerută».

La cita aparece porque **solo hay una lista**, y está en `App`.
