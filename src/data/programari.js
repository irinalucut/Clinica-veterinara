import { azi, adunaZile } from "../utils/timp.js"

// The dates follow the real day, so the demo works on any date
const maine = adunaZile(azi(), 1)
const poimaine = adunaZile(azi(), 2)

export const programari = [
    // today
    { id: 1, animal_id: 1, medic_id: 1, serviciu_id: 2, data: azi(), ora_start: "09:00", ora_sfarsit: "09:15", status: "finalizata", motiv: "Rapel vaccin antirabic" },
    { id: 2, animal_id: 3, medic_id: 1, serviciu_id: 1, data: azi(), ora_start: "10:00", ora_sfarsit: "10:30", status: "sosit", motiv: "Șchiopătează de două zile" },
    { id: 3, animal_id: 2, medic_id: 1, serviciu_id: 3, data: azi(), ora_start: "11:00", ora_sfarsit: "11:15", status: "confirmata", motiv: "Deparazitare internă" },
    { id: 4, animal_id: 4, medic_id: 3, serviciu_id: 5, data: azi(), ora_start: "13:00", ora_sfarsit: "13:45", status: "confirmata", motiv: "Vărsături repetate" },
    { id: 5, animal_id: 5, medic_id: 1, serviciu_id: 4, data: azi(), ora_start: "14:00", ora_sfarsit: "14:20", status: "anulata", motiv: "Control după tratament" },
    // tomorrow
    { id: 6, animal_id: 1, medic_id: 2, serviciu_id: 6, data: maine, ora_start: "10:00", ora_sfarsit: "11:30", status: "confirmata", motiv: "Sterilizare programată" },
    { id: 7, animal_id: 3, medic_id: 1, serviciu_id: 4, data: maine, ora_start: "09:30", ora_sfarsit: "09:50", status: "ceruta", motiv: "Control șchiopătat" },
    // the day after tomorrow
    { id: 8, animal_id: 2, medic_id: 3, serviciu_id: 5, data: poimaine, ora_start: "15:00", ora_sfarsit: "15:45", status: "ceruta", motiv: "Ecografie de control" },
]