# 05 · `src/components/LoginForm.vue`

## La lógica
Es la puerta de entrada. La persona escribe su email y este fichero lo busca en la lista de usuarios:

- Si lo encuentra, le entrega la ficha del usuario a `App`.
- Si no, muestra un error.

**La contraseña no se comprueba.** Para comprobarla de verdad hace falta un servidor. Si la guardáramos en el código, cualquiera podría leerla. Por eso la página avisa de que es una demo.

## Con qué se conecta
- **Lo usa** `App.vue`, cuando nadie ha entrado.
- **Lee** `utilizatori.js` (los usuarios) y `logo.png`.
- **Avisa** a `App` con `conecteaza` y le entrega el usuario.

## Línea por línea

### Los datos

```vue
  1  <script setup>
  2  import { ref } from "vue"
  3  import { utilizatori } from "../data/utilizatori.js"
  4  import logo from "../assets/logo.png"
  5
  6  const emit = defineEmits(["conecteaza"])
  7
  8  const email = ref("")
  9  const parola = ref("")
 10  const eroare = ref("")
 11  const rol = ref("") // role of the test account
```

- **Línea 1:** Empieza el JavaScript.
- **Línea 2:** Trae `ref`, para crear datos vigilados.
- **Línea 3:** Trae la lista de usuarios. `../` sube de `components/` a `src/`.
- **Línea 4:** Trae la imagen del logo. `logo` guarda su dirección.
- **Línea 6:** Declara el único aviso que puede dar: `conecteaza`.
- **Línea 8:** Lo que se escribe en el campo del email. Empieza vacío.
- **Línea 9:** Lo que se escribe en la contraseña.
- **Línea 10:** El mensaje de error. Vacío significa que no hay error.
- **Línea 11:** El rol elegido en la lista de prueba.

### Las funciones

```vue
 13  // Writes the email of the first user with the chosen role
 14  function alegeContDeTest() {
 15    email.value = utilizatori.find((u) => u.rol === rol.value).email
 16    eroare.value = ""
 17  }
 18
 19  // There is no server yet, so the password is asked for but not checked
 20  function trimite() {
 21    const cont = utilizatori.find((u) => u.email === email.value.toLowerCase() && u.activ)
 22    if (!cont) {
 23      eroare.value = "Nu există un cont activ cu acest email."
 24      return
 25    }
 26    emit("conecteaza", cont)
 27  }
 28  </script>
```

- **Línea 13:** Comentario: escribe el email del primer usuario con el rol elegido.
- **Línea 14:** Se ejecuta al elegir un rol de prueba.
- **Línea 15:** Busca el primer usuario con ese rol, coge su email y lo pone en el campo. El campo cambia solo gracias a `v-model`.
- **Línea 16:** Borra el error, si lo había.
- **Línea 17:** Termina la función.
- **Línea 19:** Comentario: no hay servidor, así que la contraseña se pide pero no se comprueba.
- **Línea 20:** Se ejecuta al pulsar «Autentificare».
- **Línea 21:** Busca un usuario que cumpla dos cosas: tiene ese email **y** está activo. `toLowerCase()` pasa lo escrito a minúsculas, para que `Irina@…` y `irina@…` valgan igual.
- **Línea 22:** `!cont` significa «no se ha encontrado ninguno».
- **Línea 23:** Guarda el mensaje de error, que aparecerá en la página.
- **Línea 24:** `return` termina la función aquí. No se llega a la línea 26, así que no se entra.
- **Línea 25:** Cierra el `if`.
- **Línea 26:** Si se ha encontrado, avisa a `App` y le entrega la ficha del usuario.
- **Líneas 27–28:** Terminan la función y el JavaScript.

### La tarjeta y el título

```vue
 30  <template>
 31    <main class="flex min-h-screen flex-col items-center justify-center gap-6 bg-page p-4 text-ink">
 32      <form
 33        class="w-full max-w-[460px] rounded-xl border border-line bg-white p-6 md:p-10"
 34        @submit.prevent="trimite"
 35      >
 36        <img :src="logo" alt="" class="mx-auto size-20" />
 37        <p class="mt-3 text-center text-2xl text-accent">Clinica Veterinară</p>
 38        <h1 class="mt-6 text-center text-[28px]">Autentificare</h1>
 39        <p class="mt-1 text-center text-hint">Bine ai revenit! Conectează-te la contul tău.</p>
```

- **Línea 30:** Empieza la parte visual.
- **Línea 31:** Una caja tan alta como la pantalla que centra todo lo que tiene dentro.
- **Línea 32:** Empieza el formulario.
- **Línea 33:** Aspecto de tarjeta: blanca, con borde y esquinas redondeadas, y 460 px de ancho como máximo.
- **Línea 34:** Al enviarlo, ejecuta `trimite` sin recargar la página.
- **Línea 35:** Termina la etiqueta de apertura del formulario.
- **Línea 36:** El logo, centrado, de 80 × 80 px.
- **Línea 37:** El nombre de la clínica, en verde.
- **Línea 38:** El título de la página.
- **Línea 39:** El saludo, en gris.

### El email y la contraseña

```vue
 41        <label class="mt-8 block">
 42          Email
 43          <input
 44            v-model.trim="email"
 45            type="email"
 46            required
 47            autocomplete="username"
 48            placeholder="exemplu@email.ro"
 49            class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3 placeholder:text-field"
 50          />
 51        </label>
 52
 53        <label class="mt-4 block">
 54          Parolă
 55          <input
 56            v-model="parola"
 57            type="password"
 58            required
 59            autocomplete="current-password"
 60            class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3"
 61          />
 62        </label>
```

- **Líneas 41–42:** Empieza el grupo del email, con su nombre.
- **Línea 43:** Empieza el campo.
- **Línea 44:** Une el campo con la variable `email`, sin espacios en los extremos.
- **Línea 45:** `type="email"`: el navegador comprueba que tiene forma de email, con su `@`.
- **Línea 46:** Es obligatorio. Si está vacío, el navegador no envía el formulario.
- **Línea 47:** Ayuda al navegador a proponer el usuario guardado.
- **Línea 48:** El texto gris de ejemplo que se ve cuando está vacío.
- **Línea 49:** El aspecto: 44 px de alto, todo el ancho, borde y esquinas redondeadas.
- **Líneas 50–51:** Cierran el campo y el grupo.
- **Líneas 53–54:** Empieza el grupo de la contraseña.
- **Líneas 55–56:** El campo, unido a la variable `parola`.
- **Línea 57:** `type="password"`: muestra puntos en lugar de letras.
- **Línea 58:** Es obligatorio.
- **Línea 59:** Ayuda al navegador a proponer la contraseña guardada.
- **Línea 60:** El mismo aspecto que el email.
- **Líneas 61–62:** Cierran el campo y el grupo.

### El error y el botón

```vue
 64        <p v-if="eroare" role="alert" class="mt-4 text-[15px] text-red-700">{{ eroare }}</p>
 65
 66        <button type="submit" class="mt-8 h-12 w-full cursor-pointer rounded-lg bg-accent text-white">
 67          Autentificare
 68        </button>
```

- **Línea 64:** El mensaje rojo. Solo existe si `eroare` tiene texto. `{{ eroare }}` lo escribe.
- **Línea 66:** El botón verde. `type="submit"` significa que envía el formulario.
- **Línea 67:** El texto del botón.
- **Línea 68:** Cierra el botón.

### El rol de prueba

```vue
 70        <div class="mt-6 border-t border-line pt-5 text-sm text-muted">
 71          <label class="flex items-center gap-3">
 72            Rol de test
 73            <select
 74              v-model="rol"
 75              class="h-10 flex-1 rounded-lg border border-field bg-white px-3 text-base text-ink"
 76              @change="alegeContDeTest"
 77            >
 78              <option value="" disabled>Alege rolul</option>
 79              <option value="proprietar">Proprietar</option>
 80              <option value="medic">Medic</option>
 81              <option value="receptioner">Recepție</option>
 82            </select>
 83          </label>
 84          <p class="mt-2 text-[13px] text-hint">Versiune demo: scrie orice parolă, nu este verificată.</p>
 85        </div>
 86      </form>
 87      <p class="text-[13px] text-hint">© 2026 Clinica Veterinară</p>
 88    </main>
 89  </template>
```

- **Línea 70:** Una zona separada por una línea, con texto pequeño.
- **Líneas 71–72:** El grupo, con el nombre «Rol de test» a la izquierda del desplegable.
- **Línea 73:** Empieza el desplegable.
- **Línea 74:** Lo une con la variable `rol`.
- **Línea 75:** Su aspecto.
- **Línea 76:** Al elegir una opción, ejecuta `alegeContDeTest`.
- **Línea 77:** Termina la etiqueta de apertura.
- **Línea 78:** La opción inicial. `disabled` impide elegirla: solo es una indicación.
- **Líneas 79–81:** Los tres roles. `value` es lo que se guarda en la variable (`receptioner`); lo de en medio es lo que se lee (`Recepție`).
- **Líneas 82–83:** Cierran el desplegable y el grupo.
- **Línea 84:** El aviso de que es una demo.
- **Líneas 85–86:** Cierran la zona y el formulario.
- **Línea 87:** El pie de página.
- **Líneas 88–89:** Cierran la caja y la parte visual.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
