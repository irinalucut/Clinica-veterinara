# Programare nouă

Status: draft · Owner: Irina Lucut

## Goal

The owner asks for an appointment, or reception makes one, only at an hour
when the doctor is free. Mockups: programare-noua, programare-noua-mobil.

## Out of scope

- Editing or cancelling an appointment.
- The SMS reminder of the mockup: there is no server to send it.

## Behavior

- [ ] Given a service, a doctor and a date, I can type the hour or click one
      of the doctor's hours; both change the same field.
- [ ] When the hour overlaps another appointment of that doctor, I see
      «Medicul are deja o programare la această oră.» and cannot confirm.
- [ ] A cancelled appointment does not block its hour; one that starts exactly
      when another ends is allowed.
- [ ] When the hour has passed or is outside the doctor's working hours, I see
      why and cannot confirm.
- [ ] When I confirm, I see «Programarea a fost salvată.» and the appointment
      shows in «Programul zilei».

## Done when

- [ ] every behavior line has been checked
