# 14 · `src/components/ProgramareNoua.vue`

## La lógica
Es la pantalla más importante. Sirve para reservar una cita y hace tres trabajos:

1. **Recoge** los datos: animal, servicio, médico, fecha, hora y motivo.
2. **Comprueba** que la hora es posible.
3. **Entrega** la cita a `App`.

La hora pasa tres controles, uno por función:

| Función | Pregunta | Ejemplo en que falla |
|---|---|---|
| `esteOcupat` | ¿El médico tiene otra cita? | Hay una de 09:30 a 09:50 y pides las 09:40 |
| `inAfaraProgramului` | ¿Está fuera de su horario? | Trabaja de 8 a 16 y pides las 7 |
| `aTrecut` | ¿Ya ha pasado? | Son las 12 y pides hoy a las 10 |

### Cuándo se pisan dos citas
La cita nueva y otra ya existente se pisan si la nueva **empieza antes de que acabe la otra** y además **acaba después de que empiece la otra**. Con una cita de 09:30 a 09:50 y un servicio de 30 minutos:

| Nueva | ¿Empieza antes de 09:50? | ¿Acaba después de 09:30? | ¿Se pisan? |
|---|---|---|---|
| 09:00–09:30 | Sí | No (acaba justo a las 09:30) | No |
| 09:15–09:45 | Sí | Sí | **Sí** |
| 09:50–10:20 | No (empieza justo a las 09:50) | Sí | No |

## Con qué se conecta
- **La usa** `App.vue`, que le da animales, citas y el animal elegido.
- **Lee** `servicii.js` (duración y precio), `medici.js`, `program_medici.js` (horarios) y `utilizatori.js` (nombres de los médicos).
- **Usa** seis funciones de `timp.js`.
- **Avisa** `adauga` (con la cita) o `anuleaza`.

## Línea por línea

### Traer y recibir

```vue
  1  <script setup>
  2  import { ref, computed } from "vue"
  3  import { servicii } from "../data/servicii.js"
  4  import { medici } from "../data/medici.js"
  5  import { programMedici } from "../data/program_medici.js"
  6  import { utilizatori } from "../data/utilizatori.js"
  7  import { azi, oraAcum, inData, minute, adunaMinute, dataLunga } from "../utils/timp.js"
  8
  9  const props = defineProps({
 10    animale: { type: Array, required: true },
 11    programari: { type: Array, required: true },
 12    animalAles: { type: Number, default: null },
 13  })
 14  const emit = defineEmits(["adauga", "anuleaza"])
```

- **Línea 1:** Empieza el JavaScript.
- **Línea 2:** Trae `ref` y `computed`.
- **Líneas 3–6:** Traen los servicios, los médicos, los horarios y los usuarios.
- **Línea 7:** Trae las herramientas de fechas y horas.
- **Línea 9:** Declara lo que recibe y lo guarda en `props`.
- **Líneas 10–11:** Los animales y las citas: listas obligatorias.
- **Línea 12:** El animal elegido en una tarjeta. No es obligatorio; si no hay, vale `null`.
- **Línea 13:** Cierra la declaración.
- **Línea 14:** Declara los dos avisos posibles.

### Lo que rellena la persona

```vue
 16  // What the user fills in; "" means nothing chosen yet
 17  const animalId = ref(props.animalAles || "")
 18  const serviciuId = ref("")
 19  const medicId = ref("")
 20  const data = ref("")
 21  const ora = ref("")
 22  const motiv = ref("")
 23  const trimis = ref(false) // true after the appointment was sent
 24
 25  const serviciiActive = servicii.filter((s) => s.activ)
```

- **Línea 16:** Comentario: `""` significa que aún no se ha elegido nada.
- **Línea 17:** El número del animal. Empieza con el de la tarjeta o, si no hay, vacío.
- **Líneas 18–22:** Servicio, médico, fecha, hora y motivo. Empiezan vacíos.
- **Línea 23:** ¿Se acaba de guardar una cita? Sirve para mostrar el mensaje de éxito.
- **Línea 25:** Deja solo los servicios activos, los que la clínica ofrece ahora.

### De un número a una ficha
Los desplegables guardan solo el número (`id`). Estas líneas buscan la ficha entera, para poder leer el nombre, el precio o la duración.

```vue
 27  // The whole objects, found by the chosen ids
 28  const animal = computed(() => props.animale.find((a) => a.id === animalId.value))
 29  const serviciu = computed(() => servicii.find((s) => s.id === serviciuId.value))
 30  const medic = computed(() => medici.find((m) => m.id === medicId.value))
 31
 32  // The doctor's working hours on the chosen day (undefined = does not work)
 33  const program = computed(() =>
 34    programMedici.find(
 35      (p) => p.medic_id === medicId.value && p.zi_saptamana === inData(data.value).getDay()
 36    )
 37  )
```

- **Línea 27:** Comentario: las fichas enteras, buscadas por su número.
- **Línea 28:** El animal elegido. Se recalcula solo cuando eliges otro.
- **Línea 29:** El servicio elegido.
- **Línea 30:** El médico elegido.
- **Línea 32:** Comentario: el horario del médico ese día. `undefined` significa que no trabaja.
- **Línea 33:** Empieza el cálculo.
- **Línea 34:** Busca en la lista de horarios.
- **Línea 35:** Tiene que ser de ese médico **y** de ese día de la semana. `getDay()` da el día de la semana de la fecha: 1 es lunes, 6 es sábado. Si aún no hay fecha, no coincide con ninguno.
- **Líneas 36–37:** Cierran la búsqueda y el cálculo.

### Los botones de hora

```vue
 39  // The hour buttons: every 30 minutes, while the service still fits
 40  const ore = computed(() => {
 41    if (!serviciu.value || !program.value) return []
 42    const lista = []
 43    const ultima = minute(program.value.ora_sfarsit) - serviciu.value.durata_minute
 44    for (let o = program.value.ora_start; minute(o) <= ultima; o = adunaMinute(o, 30)) {
 45      lista.push(o)
 46    }
 47    return lista
 48  })
```

- **Línea 39:** Comentario: cada 30 minutos, mientras el servicio quepa.
- **Línea 40:** Empieza el cálculo.
- **Línea 41:** Si falta el servicio, o el médico no trabaja, devuelve una lista vacía y termina.
- **Línea 42:** Crea una lista vacía que se irá llenando.
- **Línea 43:** La última hora posible: la de salida menos lo que dura el servicio. Si sale a las 16:00 y dura 30, son las 15:30.
- **Línea 44:** Un **bucle**: repite lo de dentro. Tiene tres partes separadas por `;`. Dónde empieza: la hora de entrada. Hasta cuándo sigue: mientras no pase de la última. Qué hace tras cada vuelta: suma 30 minutos.
- **Línea 45:** En cada vuelta, añade esa hora: 08:00, 08:30, 09:00…
- **Línea 46:** Cierra el bucle.
- **Línea 47:** Devuelve la lista llena.
- **Línea 48:** Termina el cálculo.

### El nombre del médico

```vue
 50  const numeMedic = function (m) {
 51    const u = utilizatori.find((u) => u.id === m.utilizator_id)
 52    return `Dr. ${u.prenume} ${u.nume}`
 53  }
```

- **Línea 50:** Función que recibe una ficha de médico.
- **Línea 51:** La ficha no tiene nombre, solo `utilizator_id`. Con él busca a la persona en los usuarios.
- **Línea 52:** Devuelve «Dr.», nombre y apellido.
- **Línea 53:** Termina la función.

### Control 1: ¿está ocupado?

```vue
 55  // The three checks below look at the hour in the form, or at the one they get
 56
 57  // Does the doctor have another appointment at that hour?
 58  const esteOcupat = function (hhmm = ora.value) {
 59    if (!serviciu.value || !hhmm) return false
 60    const start = minute(hhmm)
 61    const sfarsit = start + serviciu.value.durata_minute
 62    return props.programari.some((p) =>
 63      p.medic_id === medicId.value && p.data === data.value && p.status !== "anulata" &&
 64      start < minute(p.ora_sfarsit) && sfarsit > minute(p.ora_start)
 65    )
 66  }
```

- **Línea 55:** Comentario: los tres controles miran la hora del formulario, o la que les des.
- **Línea 57:** Comentario: ¿tiene otra cita a esa hora?
- **Línea 58:** `hhmm = ora.value` es un valor de reserva. `esteOcupat()` comprueba la hora del formulario; `esteOcupat("10:00")` comprueba esa. Así la misma función sirve para el mensaje y para cada botón.
- **Línea 59:** Si falta el servicio o la hora, no hay nada que comprobar: responde «no».
- **Línea 60:** Cuándo empieza la nueva, en minutos.
- **Línea 61:** Cuándo acaba: el inicio más la duración del servicio.
- **Línea 62:** `some` pregunta si hay **alguna** cita que cumpla todo lo de las líneas 63 y 64.
- **Línea 63:** Es del mismo médico, del mismo día y no está anulada.
- **Línea 64:** Y se pisan: la regla de la tabla de arriba.
- **Líneas 65–66:** Cierran la pregunta y la función.

### Control 2: ¿fuera del horario?

```vue
 68  // Is the hour outside the doctor's working hours?
 69  const inAfaraProgramului = function (hhmm = ora.value) {
 70    if (!serviciu.value || !medic.value || !data.value || !hhmm) return false
 71    if (!program.value) return true
 72    const start = minute(hhmm)
 73    const sfarsit = start + serviciu.value.durata_minute
 74    return start < minute(program.value.ora_start) || sfarsit > minute(program.value.ora_sfarsit)
 75  }
```

- **Línea 68:** Comentario: ¿está fuera de su horario?
- **Línea 69:** Empieza la función, con el mismo valor de reserva.
- **Línea 70:** Si falta algún dato, responde «no»: aún no se puede saber.
- **Línea 71:** Si el médico no trabaja ese día, responde «sí, está fuera».
- **Líneas 72–73:** El inicio y el final de la cita, en minutos.
- **Línea 74:** Está fuera si empieza antes de que entre **o** acaba después de que salga.
- **Línea 75:** Termina la función.

### Control 3: ¿ya ha pasado?

```vue
 77  // Has the hour already passed?
 78  const aTrecut = function (hhmm = ora.value) {
 79    if (!data.value || !hhmm) return false
 80    return data.value + hhmm <= azi() + oraAcum()
 81  }
```

- **Línea 77:** Comentario: ¿ya ha pasado la hora?
- **Línea 78:** Empieza la función.
- **Línea 79:** Si falta la fecha o la hora, responde «no».
- **Línea 80:** Une fecha y hora en un texto y lo compara con el de ahora. Funciona porque los dos tienen siempre la misma forma.
- **Línea 81:** Termina la función.

### Elegir hora y enviar

```vue
 83  const alegeOra = function (hhmm) {
 84    ora.value = hhmm
 85    trimis.value = false
 86  }
 87
 88  const trimite = function () {
 89    const programareNoua = {
 90      animal_id: animalId.value,
 91      medic_id: medicId.value,
 92      serviciu_id: serviciuId.value,
 93      data: data.value,
 94      ora_start: ora.value,
 95      ora_sfarsit: adunaMinute(ora.value, serviciu.value.durata_minute),
 96      motiv: motiv.value,
 97    }
 98    emit("adauga", programareNoua)
 99    ora.value = ""
100    motiv.value = ""
101    trimis.value = true
102  }
103  </script>
```

- **Línea 83:** Se ejecuta al pulsar un botón de hora.
- **Línea 84:** Pone esa hora en el campo.
- **Línea 85:** Esconde el mensaje de la cita anterior.
- **Línea 86:** Termina la función.
- **Línea 88:** Se ejecuta al confirmar.
- **Línea 89:** Prepara la ficha de la cita.
- **Líneas 90–94:** Copian lo que se ha rellenado. Los nombres (`animal_id`, `ora_start`…) son los mismos que en `programari.js`.
- **Línea 95:** Calcula la hora de fin: la de inicio más la duración.
- **Línea 96:** El motivo.
- **Línea 97:** Cierra la ficha.
- **Línea 98:** Avisa a `App` y le entrega la cita. `App` le pondrá el `id` y el estado.
- **Líneas 99–100:** Vacían la hora y el motivo, por si quieres pedir otra.
- **Línea 101:** Activa el mensaje de éxito.
- **Líneas 102–103:** Terminan la función y el JavaScript.

### El formulario: animal, servicio y médico

```vue
105  <template>
106    <h1 class="text-2xl md:text-[28px]">Programare nouă</h1>
107    <p class="mt-1 text-hint">Alege animalul, serviciul și ora care ți se potrivesc.</p>
108
109    <form
110      class="mt-6 grid items-start gap-6 xl:grid-cols-[1fr_356px]"
111      @submit.prevent="trimite"
112      @change="trimis = false"
113    >
114      <div class="grid gap-6 rounded-xl border border-line bg-white p-4 md:grid-cols-2 md:p-6">
115        <label>
116          Animal
117          <select v-model="animalId" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3">
118            <option value="" disabled>Alege animalul</option>
119            <option v-for="a of animale" :key="a.id" :value="a.id">{{ a.nume }}</option>
120          </select>
121        </label>
122
123        <label>
124          Serviciu
125          <select v-model="serviciuId" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3">
126            <option value="" disabled>Alege serviciul</option>
127            <option v-for="s of serviciiActive" :key="s.id" :value="s.id">{{ s.denumire }}</option>
128          </select>
129        </label>
130
131        <label>
132          Medic
133          <select v-model="medicId" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3">
134            <option value="" disabled>Alege medicul</option>
135            <option v-for="m of medici" :key="m.id" :value="m.id">{{ numeMedic(m) }}</option>
136          </select>
137        </label>
```

- **Línea 105:** Empieza la parte visual.
- **Líneas 106–107:** El título y la ayuda.
- **Línea 109:** Empieza el formulario.
- **Línea 110:** Cuadrícula. En pantallas muy anchas, dos columnas: el formulario ocupa lo que sobra y el resumen 356 px.
- **Línea 111:** Al enviarlo, ejecuta `trimite`.
- **Línea 112:** Si cambias cualquier campo, se esconde el mensaje de éxito.
- **Línea 113:** Termina la apertura.
- **Línea 114:** La tarjeta blanca de los campos: una columna en el móvil y dos en pantallas grandes.
- **Líneas 115–116:** Empieza el grupo «Animal».
- **Línea 117:** El desplegable, unido a `animalId`. Obligatorio.
- **Línea 118:** La opción inicial, que no se puede elegir.
- **Línea 119:** Una opción por animal. `:value="a.id"` lleva dos puntos para guardar el **número** 1 y no el texto `"1"`. Si fuera texto, `===` no encontraría al animal.
- **Líneas 120–121:** Cierran el desplegable y el grupo.
- **Líneas 123–129:** Lo mismo con los servicios activos. Muestra `denumire`, el nombre del servicio.
- **Líneas 131–137:** Lo mismo con los médicos. Para mostrar el nombre usa la función `numeMedic`.

### Fecha y hora

```vue
139        <label>
140          Data
141          <input
142            v-model="data"
143            type="date"
144            required
145            :min="azi()"
146            class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3"
147          />
148        </label>
149
150        <label>
151          Ora
152          <input v-model="ora" type="time" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3" />
153        </label>
```

- **Líneas 139–140:** Empieza el grupo «Data».
- **Líneas 141–142:** El campo, unido a `data`.
- **Línea 143:** Muestra un calendario.
- **Línea 144:** Es obligatorio.
- **Línea 145:** La fecha mínima es hoy.
- **Líneas 146–148:** El aspecto y los cierres.
- **Líneas 150–151:** Empieza el grupo «Ora».
- **Línea 152:** Un campo de hora, unido a `ora`. Los botones de abajo cambian esta misma variable, así que siempre coinciden.
- **Línea 153:** Cierra el grupo.

### Los botones de hora y los mensajes

```vue
155        <fieldset class="min-w-0 md:col-span-2">
156          <legend>Ora disponibilă</legend>
157          <p v-if="!serviciu || !medic || !data" class="mt-2 text-sm text-hint">
158            Alege întâi serviciul, medicul și data.
159          </p>
160          <p v-else-if="!program" class="mt-2 text-sm text-hint">
161            Medicul nu lucrează în ziua aleasă. Încearcă altă dată.
162          </p>
163          <div v-else class="mt-2 grid grid-cols-4 gap-2 md:flex md:flex-wrap">
164            <button
165              v-for="o of ore"
166              :key="o"
167              type="button"
168              :disabled="esteOcupat(o) || aTrecut(o)"
169              :aria-pressed="o === ora"
170              class="h-10 cursor-pointer rounded-lg border text-[15px] disabled:cursor-not-allowed disabled:border-page disabled:bg-page disabled:text-field md:w-21"
171              :class="o === ora ? 'border-accent bg-accent text-white' : 'border-field bg-white text-muted'"
172              @click="alegeOra(o)"
173            >
174              {{ o }}
175            </button>
176          </div>
177
178          <div role="alert" class="mt-2">
179            <p v-if="esteOcupat()" class="text-red-700">Medicul are deja o programare la această oră.</p>
180            <p v-else-if="inAfaraProgramului()" class="text-red-700">Medicul nu lucrează la această oră.</p>
181            <p v-else-if="aTrecut()" class="text-red-700">Această oră a trecut deja.</p>
182          </div>
183        </fieldset>
```

- **Línea 155:** Un grupo que ocupa las dos columnas.
- **Línea 156:** Su título.
- **Líneas 157–159:** Si falta el servicio, el médico o la fecha, pide que los elijas.
- **Líneas 160–162:** Si el médico no trabaja ese día, lo dice.
- **Línea 163:** Si todo está bien, la zona de botones: 4 por fila en el móvil.
- **Línea 164:** Empieza el botón.
- **Línea 165:** Se repite por cada hora de la lista `ore`.
- **Línea 166:** Su identificador es la propia hora, que no se repite.
- **Línea 167:** No envía el formulario.
- **Línea 168:** Se desactiva si esa hora está ocupada **o** ya ha pasado. Aquí sí se le da la hora: `esteOcupat(o)`.
- **Línea 169:** Para lectores de pantalla: si es la hora elegida.
- **Línea 170:** Aspecto fijo, incluido el gris de los desactivados.
- **Línea 171:** Si es la elegida, verde; si no, blanco.
- **Línea 172:** Al pulsarlo, elige esa hora.
- **Líneas 173–176:** Termina la apertura, escribe la hora y cierra el botón y la zona.
- **Línea 178:** La zona de los mensajes de error.
- **Línea 179:** Si está ocupado, lo dice en rojo. Sin nada entre paréntesis, comprueba la hora del formulario.
- **Línea 180:** Si no, pero está fuera del horario, lo dice.
- **Línea 181:** Si no, pero ya ha pasado, lo dice. Nunca salen dos mensajes a la vez.
- **Líneas 182–183:** Cierran la zona y el grupo.

### El motivo

```vue
185        <label class="md:col-span-2">
186          Motivul vizitei
187          <textarea v-model="motiv" rows="4" class="mt-2 w-full rounded-lg border border-field bg-white p-3"></textarea>
188        </label>
189      </div>
```

- **Líneas 185–186:** El grupo «Motivul vizitei», a todo el ancho.
- **Línea 187:** Un campo de 4 líneas. No es obligatorio.
- **Líneas 188–189:** Cierran el grupo y la tarjeta de los campos.

### El resumen

```vue
191      <div>
192        <section class="rounded-xl border border-line bg-white p-6">
193          <h2 class="text-xl">Rezumat</h2>
194          <dl class="mt-5 grid grid-cols-[110px_1fr] gap-y-3 text-[15px]">
195            <dt class="text-hint">Animal</dt>
196            <dd>{{ animal ? animal.nume : "–" }}</dd>
197            <dt class="text-hint">Serviciu</dt>
198            <dd>{{ serviciu ? serviciu.denumire : "–" }}</dd>
199            <dt class="text-hint">Medic</dt>
200            <dd>{{ medic ? numeMedic(medic) : "–" }}</dd>
201            <dt class="text-hint">Data</dt>
202            <dd class="first-letter:uppercase">{{ data ? dataLunga(data) : "–" }}</dd>
203            <dt class="text-hint">Ora</dt>
204            <dd>{{ ora && serviciu ? `${ora} – ${adunaMinute(ora, serviciu.durata_minute)}` : "–" }}</dd>
205          </dl>
206          <p class="mt-5 flex items-center justify-between border-t border-line pt-4 text-[15px] text-hint">
207            Cost estimat
208            <span class="text-xl text-ink">{{ serviciu ? `${serviciu.pret} lei` : "–" }}</span>
209          </p>
210          <p class="mt-1 text-[13px] text-hint">Plata se face la clinică.</p>
211        </section>
```

- **Línea 191:** La columna de la derecha (en el móvil, debajo).
- **Líneas 192–193:** La tarjeta del resumen y su título.
- **Línea 194:** Lista de parejas: 110 px para los nombres y el resto para los valores.
- **Líneas 195–196:** El animal. Si ya hay uno elegido, su nombre; si no, un guion.
- **Líneas 197–198:** El servicio, igual.
- **Líneas 199–200:** El médico, igual.
- **Líneas 201–202:** La fecha, escrita en largo.
- **Líneas 203–204:** La hora de inicio y la de fin. Necesita la hora **y** el servicio, porque el fin depende de la duración.
- **Línea 205:** Cierra la lista.
- **Líneas 206–207:** Empieza el coste, separado por una línea.
- **Línea 208:** El precio del servicio elegido.
- **Líneas 209–211:** Cierra el coste, añade una nota y cierra el resumen.

### Los botones finales

```vue
213        <button
214          type="submit"
215          :disabled="esteOcupat() || inAfaraProgramului() || aTrecut() || !animalId"
216          class="mt-6 h-12 w-full cursor-pointer rounded-lg bg-accent text-white disabled:cursor-not-allowed disabled:opacity-50"
217        >
218          Confirmă programarea
219        </button>
220        <p v-if="trimis" role="status" class="mt-4 rounded-lg bg-accent-soft p-3 text-center text-[15px]">
221          Programarea a fost salvată.
222        </p>
223        <button type="button" class="mt-2 w-full cursor-pointer py-3 text-[15px] text-hint" @click="emit('anuleaza')">
224          Anulează
225        </button>
226      </div>
227    </form>
228  </template>
```

- **Líneas 213–214:** El botón de confirmar, que envía el formulario.
- **Línea 215:** Se desactiva si falla cualquiera de los tres controles, o si no hay animal.
- **Línea 216:** Aspecto: verde y ancho; medio transparente si está desactivado.
- **Líneas 217–219:** Termina la apertura, el texto y el cierre.
- **Líneas 220–222:** El mensaje de éxito. Solo se ve después de guardar.
- **Línea 223:** «Anulează»: no envía nada, solo avisa a `App`.
- **Líneas 224–225:** El texto y el cierre.
- **Líneas 226–228:** Cierran la columna, el formulario y la parte visual.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
