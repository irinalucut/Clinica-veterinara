# 04 · `src/App.vue`

## La lógica
Es el cerebro. Hace tres cosas:

1. **Guarda los datos**: quién ha entrado, los animales, las citas y qué pantalla se ve.
2. **Reparte**: le da a cada pantalla solo los datos que necesita.
3. **Escucha**: cuando una pantalla avisa de algo, él cambia los datos.

¿Por qué los datos están aquí y no en cada pantalla? Porque la cita que crea «Programare nouă» tiene que verse en «Programul zilei». Con una sola lista en un solo sitio, las dos ven lo mismo.

Imagina una oficina: `App` es el jefe con el archivador. Los demás le piden copias y le traen novedades, pero solo el jefe abre el archivador.

## Con qué se conecta
| Fichero | Qué le da `App` | Qué avisos recibe |
|---|---|---|
| `LoginForm` | Nada | `conecteaza` (alguien entra) |
| `AppHeader` | El usuario | Ninguno |
| `RoleMenu` | El rol y la pantalla actual | Pantalla nueva, `deconecteaza` |
| `AnimaleleMele` | Animales y citas | `programeaza`, `adauga` |
| `ProgramareNoua` | Animales, citas y animal elegido | `adauga`, `anuleaza` |
| `ProgramulZilei` | Animales, citas y si es médico | `checkin`, `incepe` |

Además lee tres ficheros de datos: `animale.js`, `programari.js` y `medici.js`.

## Línea por línea

### Traer las piezas

```vue
  1  <script setup>
  2  import { ref, computed } from "vue"
  3  import { animale } from "./data/animale.js"
  4  import { programari } from "./data/programari.js"
  5  import { medici } from "./data/medici.js"
  6  import LoginForm from "./components/LoginForm.vue"
  7  import AppHeader from "./components/AppHeader.vue"
  8  import RoleMenu from "./components/RoleMenu.vue"
  9  import AnimaleleMele from "./components/AnimaleleMele.vue"
 10  import ProgramareNoua from "./components/ProgramareNoua.vue"
 11  import ProgramulZilei from "./components/ProgramulZilei.vue"
```

- **Línea 1:** Empieza la parte de JavaScript.
- **Línea 2:** Trae de Vue `ref` (dato vigilado) y `computed` (dato calculado).
- **Líneas 3–5:** Traen las listas de prueba: animales, citas y médicos. Las llaves indican que cogemos ese nombre concreto del fichero.
- **Líneas 6–11:** Traen los seis componentes que `App` coloca en la página.

### Los datos que guarda

```vue
 13  // Shared state
 14  const utilizator = ref(null) // who is logged in; null = nobody
 15  const ecran = ref("")
 16  const listaAnimale = ref(animale)
 17  const listaProgramari = ref(programari)
 18  const animalAles = ref(null) // id of the animal chosen on its card
 19
 20  // First screen of each role
 21  const ecranPrincipal = { proprietar: "animale", medic: "program", receptioner: "program" }
```

- **Línea 13:** Comentario: «estado compartido», es decir, los datos que usan varias pantallas.
- **Línea 14:** Quién ha entrado. Empieza en `null`: nadie.
- **Línea 15:** El nombre de la pantalla que se ve. Empieza vacío.
- **Línea 16:** La lista de animales, metida en un `ref` para que la página cambie al añadir uno.
- **Línea 17:** Lo mismo con las citas.
- **Línea 18:** El número (`id`) del animal elegido en una tarjeta. `null`: ninguno.
- **Línea 20:** Comentario: «la primera pantalla de cada rol».
- **Línea 21:** Un objeto que funciona como un diccionario: buscas el rol y te da su primera pantalla. Asistent y Admin no están porque todavía no tienen pantallas.

### Los datos que calcula

```vue
 23  // The role comes from the logged in user, nobody can choose another one
 24  const rol = computed(() => (utilizator.value ? utilizator.value.rol : ""))
 25
 26  // An owner sees only their own animals; the clinic sees all of them
 27  const animaleVizibile = computed(() => {
 28    if (rol.value !== "proprietar") return listaAnimale.value
 29    return listaAnimale.value.filter((a) => a.proprietar_id === utilizator.value.id)
 30  })
 31
 32  // A doctor sees only their own appointments; reception sees all of them
 33  const programariVizibile = computed(() => {
 34    if (rol.value !== "medic") return listaProgramari.value
 35    const medic = medici.find((m) => m.utilizator_id === utilizator.value.id)
 36    return listaProgramari.value.filter((p) => p.medic_id === medic.id)
 37  })
```

- **Línea 23:** Comentario: el rol viene del usuario, nadie puede elegir otro.
- **Línea 24:** Calcula el rol. Se lee: «¿hay usuario? Entonces su rol. Si no, texto vacío».
- **Línea 26:** Comentario: un propietario solo ve sus animales; la clínica, todos.
- **Línea 27:** Empieza el cálculo de los animales que se pueden ver.
- **Línea 28:** Si el rol **no** es propietario, devuelve la lista entera y termina.
- **Línea 29:** Si ha llegado aquí, es propietario. `filter` se queda con los animales cuyo `proprietar_id` es el `id` del usuario.
- **Línea 30:** Termina el cálculo.
- **Línea 32:** Comentario: un médico solo ve sus citas; recepción, todas.
- **Línea 33:** Empieza el cálculo de las citas que se pueden ver.
- **Línea 34:** Si no es médico, devuelve todas y termina.
- **Línea 35:** Los médicos tienen dos números: uno como usuario y otro como médico. Esta línea busca en `medici` la ficha que corresponde al usuario que ha entrado.
- **Línea 36:** Se queda con las citas de ese médico.
- **Línea 37:** Termina el cálculo.

### Entrar y salir

```vue
 39  function conecteaza(cont) {
 40    utilizator.value = cont
 41    animalAles.value = null
 42    ecran.value = ecranPrincipal[cont.rol] || "" // "" = this role has no screens yet
 43  }
 44
 45  function deconecteaza() {
 46    utilizator.value = null
 47  }
```

- **Línea 39:** Función que se ejecuta cuando alguien entra. `cont` es la ficha del usuario, que envía `LoginForm`.
- **Línea 40:** La guarda. En ese momento, la página cambia del login a la aplicación.
- **Línea 41:** Olvida el animal que eligió la persona anterior.
- **Línea 42:** Busca la primera pantalla de su rol. Si no hay, usa `""` (lo que va tras `||`).
- **Línea 43:** Termina la función.
- **Línea 45:** Función para salir.
- **Línea 46:** Vuelve a poner `null`: nadie. La página muestra otra vez el login.
- **Línea 47:** Termina la función.

### Cambiar los datos

```vue
 49  function programeazaAnimal(id) {
 50    animalAles.value = id
 51    ecran.value = "programare"
 52  }
 53
 54  function adaugaAnimal(animalNou) {
 55    listaAnimale.value.push({
 56      ...animalNou,
 57      id: listaAnimale.value.length + 1,
 58      proprietar_id: utilizator.value.id,
 59    })
 60  }
 61
 62  function adaugaProgramare(programareNoua) {
 63    listaProgramari.value.push({
 64      ...programareNoua,
 65      id: listaProgramari.value.length + 1,
 66      status: rol.value === "proprietar" ? "ceruta" : "confirmata",
 67    })
 68  }
```

- **Línea 49:** Se ejecuta al pulsar «Programare nouă» en la tarjeta de un animal. Recibe su `id`.
- **Línea 50:** Recuerda qué animal era.
- **Línea 51:** Cambia a la pantalla del formulario, que aparecerá con ese animal ya elegido.
- **Línea 52:** Termina la función.
- **Línea 54:** Añade un animal. Recibe los datos del formulario.
- **Línea 55:** `push` añade una ficha al final de la lista. `({` abre la ficha nueva.
- **Línea 56:** Copia todos los datos del formulario: nombre, especie, raza…
- **Línea 57:** Le pone un número nuevo: cuántos animales hay, más 1. Si hay 5, será el 6.
- **Línea 58:** Apunta que su dueño es el usuario que ha entrado.
- **Líneas 59–60:** Cierran la ficha y la función.
- **Línea 62:** Añade una cita. Funciona igual que la anterior.
- **Línea 63:** Añade una ficha a la lista de citas.
- **Línea 64:** Copia los datos del formulario.
- **Línea 65:** Le pone un número nuevo.
- **Línea 66:** El estado depende de quién la crea. Si es un propietario, `ceruta` (pedida); si es recepción, `confirmata`.
- **Líneas 67–68:** Cierran la ficha y la función.

```vue
 70  function schimbaStatus(id, status) {
 71    const programare = listaProgramari.value.find((p) => p.id === id)
 72    programare.status = status
 73  }
 74
 75  function faCheckin(id) {
 76    schimbaStatus(id, "sosit")
 77  }
 78
 79  function incepeConsultatia(id) {
 80    schimbaStatus(id, "in_desfasurare")
 81  }
 82  </script>
```

- **Línea 70:** Función general para cambiar el estado de una cita. Necesita saber cuál (`id`) y qué estado (`status`).
- **Línea 71:** Busca la cita con ese número.
- **Línea 72:** Le cambia el estado. Como la lista está vigilada, la página se actualiza sola.
- **Línea 73:** Termina la función.
- **Líneas 75–77:** El check-in: cambia el estado a `sosit` (ha llegado). Reutiliza la función de antes en lugar de repetir el código.
- **Líneas 79–81:** Empezar la consulta: cambia el estado a `in_desfasurare` (en curso).
- **Línea 82:** Termina la parte de JavaScript.

### Lo que se ve

```vue
 84  <template>
 85    <LoginForm v-if="!utilizator" @conecteaza="conecteaza" />
 86
 87    <div v-else class="flex min-h-screen flex-col bg-page text-ink">
 88      <AppHeader :utilizator="utilizator" />
 89
 90      <div class="flex flex-1">
 91        <RoleMenu v-model:ecran="ecran" :rol="rol" @deconecteaza="deconecteaza" />
```

- **Línea 84:** Empieza la parte visual.
- **Línea 85:** Si **no** hay usuario (`!utilizator`), muestra el login. Cuando el login avise `conecteaza`, ejecuta la función `conecteaza`.
- **Línea 87:** Si sí hay usuario, muestra esta caja con toda la aplicación. Las clases la hacen tan alta como la pantalla, con los elementos en columna y fondo verde pálido.
- **Línea 88:** La cabecera. Le da el usuario para que escriba su nombre.
- **Línea 90:** Una caja que pone en fila el menú y el contenido, y ocupa el alto que queda.
- **Línea 91:** El menú. `v-model:ecran` une la pantalla actual en los dos sentidos: el menú la lee y la cambia. `:rol` le dice qué botones enseñar. Si avisa `deconecteaza`, se sale.

```vue
 93        <main class="min-w-0 flex-1 p-4 pb-20 md:p-10">
 94          <AnimaleleMele
 95            v-if="ecran === 'animale'"
 96            :animale="animaleVizibile"
 97            :programari="listaProgramari"
 98            @programeaza="programeazaAnimal"
 99            @adauga="adaugaAnimal"
100          />
101          <ProgramareNoua
102            v-else-if="ecran === 'programare'"
103            :animale="animaleVizibile"
104            :programari="listaProgramari"
105            :animal-ales="animalAles"
106            @adauga="adaugaProgramare"
107            @anuleaza="ecran = ecranPrincipal[rol]"
108          />
109          <ProgramulZilei
110            v-else-if="ecran === 'program'"
111            :animale="listaAnimale"
112            :programari="programariVizibile"
113            :este-medic="rol === 'medic'"
114            @checkin="faCheckin"
115            @incepe="incepeConsultatia"
116          />
117          <p v-else class="text-hint">Ecranele pentru rolul tău nu sunt gata încă.</p>
118        </main>
119      </div>
120    </div>
121  </template>
```

- **Línea 93:** La zona del contenido. `pb-20` deja sitio abajo para que, en el móvil, la barra del menú no tape nada.
- **Líneas 94–95:** La pantalla «Animalele mele», solo si la pantalla actual es `animale`.
- **Línea 96:** Le da los animales que puede ver este usuario.
- **Línea 97:** Le da las citas, para calcular la próxima visita.
- **Línea 98:** Si avisa `programeaza`, abre el formulario con ese animal.
- **Línea 99:** Si avisa `adauga`, añade el animal.
- **Línea 100:** Cierra la etiqueta.
- **Líneas 101–102:** Si no era la anterior, pero es `programare`, muestra el formulario de citas.
- **Línea 103:** Le da los animales que se pueden elegir.
- **Línea 104:** Le da **todas** las citas, no solo las del usuario. Hacen falta para saber qué horas están ocupadas.
- **Línea 105:** Le da el animal elegido en la tarjeta, si lo hay.
- **Línea 106:** Si avisa `adauga`, añade la cita.
- **Línea 107:** Si avisa `anuleaza`, vuelve a la primera pantalla de su rol.
- **Línea 108:** Cierra la etiqueta.
- **Líneas 109–110:** Si es `program`, muestra el programa del día.
- **Línea 111:** Le da todos los animales, para escribir el nombre de cada paciente.
- **Línea 112:** Le da las citas que puede ver este usuario.
- **Línea 113:** Le dice si es médico. La comparación da `true` o `false`.
- **Línea 114:** Si avisa `checkin`, ejecuta `faCheckin`.
- **Línea 115:** Si avisa `incepe`, ejecuta `incepeConsultatia`.
- **Línea 116:** Cierra la etiqueta.
- **Línea 117:** Si no es ninguna de las tres, escribe que las pantallas de ese rol no están listas. Les pasa a Asistent y Admin.
- **Líneas 118–121:** Cierran, en orden, el contenido, la fila, la caja grande y la parte visual.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
