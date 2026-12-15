# 09 · `src/utils/timp.js`

## La lógica
Es una caja de herramientas para fechas y horas. No se ve nada en la página. Está aparte porque varios ficheros necesitan lo mismo, y así se escribe una sola vez.

En nuestros datos, las fechas y las horas son **textos**: `"2026-12-15"` y `"09:30"`. Pero con textos no se puede sumar. Estas funciones los convierten, calculan y los vuelven a convertir en texto.

Para calcular fechas, JavaScript tiene un objeto llamado `Date`, que sabe cuántos días tiene cada mes o qué día de la semana es.

## Con qué se conecta
| Función | La usan |
|---|---|
| `azi` | AnimalCard, AnimalForm, ProgramareNoua, ProgramulZilei, programari.js |
| `oraAcum` | AnimalCard, ProgramareNoua |
| `inData` | AnimalCard, ProgramareNoua |
| `adunaZile` | ProgramulZilei, programari.js |
| `minute`, `adunaMinute` | ProgramareNoua |
| `dataLunga` | ProgramareNoua, ProgramulZilei |
| `dataScurta` | AnimalCard |

No importa nada: no depende de ningún otro fichero.

## Línea por línea

### De `Date` a texto, y al revés

```js
  1  // Small helpers for dates ("2026-12-15") and hours ("09:30").
  2
  3  // Date object -> "2026-12-15"
  4  function inText(d) {
  5    const luna = String(d.getMonth() + 1).padStart(2, "0")
  6    const zi = String(d.getDate()).padStart(2, "0")
  7    return `${d.getFullYear()}-${luna}-${zi}`
  8  }
  9
 10  // "2026-12-15" -> Date object, at midnight local time
 11  export function inData(text) {
 12    return new Date(text + "T00:00")
 13  }
 14
 15  export function azi() {
 16    return inText(new Date())
 17  }
```

- **Línea 1:** Comentario: herramientas para fechas y horas.
- **Línea 3:** Comentario: convierte un `Date` en `"2026-12-15"`.
- **Línea 4:** La función recibe un `Date` llamado `d`. No lleva `export` porque solo se usa dentro de este fichero.
- **Línea 5:** Calcula el mes. `getMonth()` cuenta desde 0 (enero es 0), por eso se suma 1. `String(…)` lo pasa a texto. `padStart(2, "0")` lo rellena con ceros hasta tener 2 cifras: `"3"` pasa a `"03"`.
- **Línea 6:** Lo mismo con el día. `getDate()` sí empieza en 1.
- **Línea 7:** Junta año, mes y día con guiones.
- **Línea 8:** Termina la función.
- **Línea 10:** Comentario: el camino contrario, de texto a `Date`.
- **Línea 11:** Recibe un texto. `export` permite usarla en otros ficheros.
- **Línea 12:** Crea el `Date`. Añade `"T00:00"` (las doce de la noche) para que use la hora de nuestro país. Sin eso usaría la hora universal, y en algunos países saldría el día anterior.
- **Línea 13:** Termina la función.
- **Líneas 15–17:** `azi` es «hoy». `new Date()` sin nada dentro es el momento actual, y `inText` lo convierte en texto.

### Hora actual y sumar días

```js
 19  // The hour now: "14:05"
 20  export function oraAcum() {
 21    return new Date().toTimeString().slice(0, 5)
 22  }
 23
 24  // adunaZile("2026-12-15", 1) -> "2026-12-16"
 25  export function adunaZile(text, zile) {
 26    const d = inData(text)
 27    d.setDate(d.getDate() + zile)
 28    return inText(d)
 29  }
```

- **Línea 19:** Comentario: la hora de ahora.
- **Línea 20:** Empieza la función.
- **Línea 21:** `toTimeString()` da algo como `"14:05:33 GMT+0200"`. `slice(0, 5)` corta los 5 primeros caracteres: `"14:05"`.
- **Línea 22:** Termina la función.
- **Línea 24:** Comentario con un ejemplo.
- **Línea 25:** Recibe una fecha y cuántos días sumar. Con `-1`, resta uno.
- **Línea 26:** Convierte el texto en `Date`.
- **Línea 27:** Coge el día y le suma los días. Si se pasa del mes, `Date` cambia de mes solo: 31 de diciembre + 1 es 1 de enero.
- **Línea 28:** Lo devuelve como texto.
- **Línea 29:** Termina la función.

### Horas y minutos
¿Por qué pasar a minutos? Porque como texto `"9:00"` es «mayor» que `"10:00"`: compara letra a letra, y 9 va después de 1. En números, 540 es menor que 600, que es lo correcto.

```js
 31  // minute("09:30") -> 570, the minutes since midnight
 32  export function minute(hhmm) {
 33    const [h, m] = hhmm.split(":").map(Number)
 34    return h * 60 + m
 35  }
 36
 37  // adunaMinute("09:30", 45) -> "10:15"
 38  export function adunaMinute(hhmm, durata) {
 39    const total = minute(hhmm) + durata
 40    const h = String(Math.floor(total / 60)).padStart(2, "0")
 41    const m = String(total % 60).padStart(2, "0")
 42    return `${h}:${m}`
 43  }
```

- **Línea 31:** Comentario con un ejemplo: 9:30 son 570 minutos desde la medianoche.
- **Línea 32:** Recibe una hora. El nombre `hhmm` recuerda la forma: dos cifras de hora y dos de minutos.
- **Línea 33:** Tres pasos. `split(":")` corta por los dos puntos: `["09", "30"]`. `map(Number)` convierte cada trozo en número: `[9, 30]`. `const [h, m]` guarda el primero en `h` y el segundo en `m`.
- **Línea 34:** Horas por 60, más los minutos: 9 × 60 + 30 = 570.
- **Línea 35:** Termina la función.
- **Línea 37:** Comentario con un ejemplo.
- **Línea 38:** Recibe una hora y cuántos minutos sumar.
- **Línea 39:** Pasa la hora a minutos y suma: 570 + 45 = 615.
- **Línea 40:** Las horas. 615 ÷ 60 = 10,25, y `Math.floor` quita los decimales: 10.
- **Línea 41:** Los minutos. `%` es el **resto** de la división: 615 entre 60 son 10 y sobran 15.
- **Línea 42:** Los junta: `"10:15"`.
- **Línea 43:** Termina la función.

### Fechas para leer

```js
 45  // "2026-12-15" -> "marți, 15 decembrie 2026"
 46  export function dataLunga(text) {
 47    return inData(text).toLocaleDateString("ro-RO", {
 48      weekday: "long", day: "numeric", month: "long", year: "numeric",
 49    })
 50  }
 51
 52  // "2026-12-15" -> "marți, 15 dec."
 53  export function dataScurta(text) {
 54    return inData(text).toLocaleDateString("ro-RO", {
 55      weekday: "long", day: "numeric", month: "short",
 56    })
 57  }
```

- **Línea 45:** Comentario con un ejemplo.
- **Línea 46:** Recibe una fecha.
- **Línea 47:** `toLocaleDateString` la escribe como se hace en un idioma. `"ro-RO"` es el rumano de Rumanía.
- **Línea 48:** Cómo se quiere cada parte: día de la semana entero, día en número, mes entero, año en número.
- **Líneas 49–50:** Cierran las opciones y la función.
- **Líneas 52–57:** Igual, pero más corta: el mes abreviado (`short`) y sin año. Se usa en las tarjetas, donde hay poco sitio.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
