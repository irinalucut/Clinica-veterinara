# Login

Status: draft · Owner: Irina Lucut

## Goal

The user logs in with their email and reaches the screens of their role.
Mockup: login.

## Out of scope

- Checking the password: there is no server, and passwords never go in the
  repository (docs/hard-rules.md, rule 4).
- «Ai uitat parola?» and «Înregistrează-te»: their screens do not exist yet.
- Staying logged in after a page reload.

## Behavior

- [ ] Given nobody is logged in, I see only the login page, without the menu.
- [ ] When I choose a test role, the email of that account is filled in.
- [ ] When the email or the password is empty, the form is not sent.
- [ ] When no active account has that email, I see an error and stay here.
- [ ] When I log in as Proprietar, Medic or Recepție, I see the first screen
      and the menu of that role, with that user's own data.
- [ ] When I log in as Asistent or Admin, I see that their screens are not
      ready yet.
- [ ] When I click «Deconectare», I am back at the login page, with empty
      fields.

## Done when

- [ ] every behavior line has been checked
