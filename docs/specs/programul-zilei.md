# Programul zilei

Status: draft · Owner: Irina Lucut

## Goal

The doctor and reception see the appointments of a day and mark who arrived.
Mockups: programul-zilei, programul-zilei-mobil, check-in.

## Out of scope

- The consultation screen and the patient's file.
- Confirming an appointment asked for by an owner (status «Cerută»).

## Behavior

- [ ] Given a day, I see its appointments ordered by hour, each with a status
      badge that looks different for every status.
- [ ] When I click «Check-in» on a «Confirmată» appointment, it becomes
      «Sosit», the button goes away and the numbers on top change.
- [ ] Given the role Medic, when I click «Începe consultația» on a «Sosit»
      appointment, it becomes «În desfășurare». Reception has no such button.
- [ ] Given a day without appointments, I see a message instead of the table.

## Done when

- [ ] every behavior line has been checked
