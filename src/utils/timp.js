// Small helpers for dates ("2026-12-15") and hours ("09:30").

// Date object -> "2026-12-15"
function inText(d) {
  const luna = String(d.getMonth() + 1).padStart(2, "0")
  const zi = String(d.getDate()).padStart(2, "0")
  return `${d.getFullYear()}-${luna}-${zi}`
}

// "2026-12-15" -> Date object, at midnight local time
export function inData(text) {
  return new Date(text + "T00:00")
}

export function azi() {
  return inText(new Date())
}

// The hour now: "14:05"
export function oraAcum() {
  return new Date().toTimeString().slice(0, 5)
}

// adunaZile("2026-12-15", 1) -> "2026-12-16"
export function adunaZile(text, zile) {
  const d = inData(text)
  d.setDate(d.getDate() + zile)
  return inText(d)
}

// minute("09:30") -> 570, the minutes since midnight
export function minute(hhmm) {
  const [h, m] = hhmm.split(":").map(Number)
  return h * 60 + m
}

// adunaMinute("09:30", 45) -> "10:15"
export function adunaMinute(hhmm, durata) {
  const total = minute(hhmm) + durata
  const h = String(Math.floor(total / 60)).padStart(2, "0")
  const m = String(total % 60).padStart(2, "0")
  return `${h}:${m}`
}

// "2026-12-15" -> "marți, 15 decembrie 2026"
export function dataLunga(text) {
  return inData(text).toLocaleDateString("ro-RO", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  })
}

// "2026-12-15" -> "marți, 15 dec."
export function dataScurta(text) {
  return inData(text).toLocaleDateString("ro-RO", {
    weekday: "long", day: "numeric", month: "short",
  })
}
