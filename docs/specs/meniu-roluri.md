# Menu per role

Status: draft · Owner: Irina Lucut

## Goal

The logged in user sees the menu and the screens of their role, without a
router (criterion 4). The role comes from the login (docs/specs/login.md).

## Out of scope

- The screens of the roles Asistent and Admin.
- Screens that are not built yet: they have no menu button.
- Saving: a page reload brings back the test data of src/data/.

## Behavior

- [ ] Given I log in as a Proprietar, I see «Animalele mele» with only the animals of that owner.
- [ ] Given I log in as a Medic, the menu shows only «Programul zilei», with the
      appointments of that doctor.
- [ ] Given I log in as Recepție, the menu shows «Programul zilei» (all doctors)
      and «Programare nouă».
- [ ] When I click «Programare nouă» on an animal's card, the form opens with
      that animal already chosen.
- [ ] Given a service, a doctor and a date, I see the doctor's hours; the ones
      taken or past cannot be clicked.
- [ ] When I confirm, I see a message and that hour becomes unavailable; the
      appointment also shows on the other screens.

## Done when

- [ ] every behavior line has been checked
