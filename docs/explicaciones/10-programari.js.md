# 10 · `src/data/programari.js`

## La lógica
Es la lista de citas de prueba. Todavía no hay base de datos, así que los datos están escritos aquí. Las fechas se calculan a partir de hoy: la demo funciona cualquier día.

Al recargar la página se vuelve a esta lista, y las citas nuevas se pierden. `App` las añade en la memoria del navegador, no en este fichero.

## Con qué se conecta
- **Usa** `azi` y `adunaZile` de `timp.js`.
- **Lo lee** `App.vue`.
- Cada cita **apunta a otras listas con números**. Por ejemplo, `animal_id: 3` significa «el animal cuyo `id` es 3». Así el nombre de Bruno está escrito en un solo sitio.

## Línea por línea

```js
  1  import { azi, adunaZile } from "../utils/timp.js"
  2
  3  // The dates follow the real day, so the demo works on any date
  4  const maine = adunaZile(azi(), 1)
  5  const poimaine = adunaZile(azi(), 2)
```

- **Línea 1:** Trae las dos funciones de fechas.
- **Línea 3:** Comentario: las fechas siguen al día real.
- **Línea 4:** `maine` es mañana: hoy más 1 día.
- **Línea 5:** `poimaine` es pasado mañana: hoy más 2.

```js
  7  export const programari = [
  8      // today
  9      { id: 1, animal_id: 1, medic_id: 1, serviciu_id: 2, data: azi(), ora_start: "09:00", ora_sfarsit: "09:15", status: "finalizata", motiv: "Rapel vaccin antirabic" },
 10      { id: 2, animal_id: 3, medic_id: 1, serviciu_id: 1, data: azi(), ora_start: "10:00", ora_sfarsit: "10:30", status: "sosit", motiv: "Șchiopătează de două zile" },
 11      { id: 3, animal_id: 2, medic_id: 1, serviciu_id: 3, data: azi(), ora_start: "11:00", ora_sfarsit: "11:15", status: "confirmata", motiv: "Deparazitare internă" },
 12      { id: 4, animal_id: 4, medic_id: 3, serviciu_id: 5, data: azi(), ora_start: "13:00", ora_sfarsit: "13:45", status: "confirmata", motiv: "Vărsături repetate" },
 13      { id: 5, animal_id: 5, medic_id: 1, serviciu_id: 4, data: azi(), ora_start: "14:00", ora_sfarsit: "14:20", status: "anulata", motiv: "Control după tratament" },
 14      // tomorrow
 15      { id: 6, animal_id: 1, medic_id: 2, serviciu_id: 6, data: maine, ora_start: "10:00", ora_sfarsit: "11:30", status: "confirmata", motiv: "Sterilizare programată" },
 16      { id: 7, animal_id: 3, medic_id: 1, serviciu_id: 4, data: maine, ora_start: "09:30", ora_sfarsit: "09:50", status: "ceruta", motiv: "Control șchiopătat" },
 17      // the day after tomorrow
 18      { id: 8, animal_id: 2, medic_id: 3, serviciu_id: 5, data: poimaine, ora_start: "15:00", ora_sfarsit: "15:45", status: "ceruta", motiv: "Ecografie de control" },
 19  ]
```

- **Línea 7:** Crea la lista y la comparte con `export`. El corchete la abre.
- **Línea 8:** Comentario: citas de hoy.
- **Línea 9:** La primera cita. De izquierda a derecha: su número; el animal 1 (Rex); el médico 1; el servicio 2 (vacuna); la fecha; cuándo empieza y acaba; el estado; y el motivo.
- **Línea 10:** Cita de Bruno, que ya ha llegado (`sosit`).
- **Línea 11:** Cita de Miți, confirmada. Es la que tiene botón «Check-in».
- **Línea 12:** Cita de Luna, con el médico 3.
- **Línea 13:** Cita de Coco, anulada. Al estar anulada, esa hora queda libre.
- **Línea 14:** Comentario: citas de mañana.
- **Línea 15:** Rex, con el médico 2.
- **Línea 16:** Bruno, con el médico 1. Está pedida (`ceruta`), sin confirmar.
- **Línea 17:** Comentario: pasado mañana.
- **Línea 18:** Miți, con el médico 3.
- **Línea 19:** Cierra la lista.

## Los otros ficheros de datos
Los escribiste tú y tienen la misma forma: una lista de fichas con `export`.

| Fichero | Qué guarda | A quién apunta |
|---|---|---|
| `utilizatori.js` | Personas: nombre, email, rol, si están activas | A nadie |
| `animale.js` | Animales: nombre, especie, raza, nacimiento, alergias | `proprietar_id` → utilizatori |
| `medici.js` | Médicos: especialidad | `utilizator_id` → utilizatori |
| `servicii.js` | Servicios: nombre, duración en minutos, precio | A nadie |
| `program_medici.js` | Horario: día de la semana (1 = lunes), entrada y salida | `medic_id` → medici |

Un ejemplo de cómo seguir los números. ¿Quién es el dueño del paciente de la cita 2? Su `animal_id` es 3 → el animal 3 es Bruno y su `proprietar_id` es 2 → el usuario 2 es Irina Ionescu.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
