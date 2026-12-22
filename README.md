# Indore Esports: college front-end project

A single-page esports community website built as a college project. It shows tournaments, a leaderboard, teams, a countdown and a contact form.

**It is a front-end demo with sample data and no backend.** Nothing is real-time, and nothing is saved or sent anywhere.

## How it was built
I built the original page by hand, writing every line myself, as a college project. The 2026 cleanup described below was done with Claude Code.

## Sample data
- The tournaments, leaderboard handles, team names and stats are all made up. Any resemblance to real players or teams is a coincidence.
- Tournament dates are set relative to today when the page loads, so there are always two upcoming and two ended examples.
- Logins, registration, tournament registration and the contact form are demos. They show a message and do not store or send anything. The page says so wherever it applies.

## What works
- Tournament cards with search and filters by game and by status (upcoming or ended). Ended tournaments are greyed out, marked "Ended" and cannot be registered for.
- A countdown to the next upcoming tournament. When none is left, it says "No upcoming tournament".
- Leaderboard and team sections, built from the sample data in `app.js`.
- A layout that fits a 390 px wide phone screen without sideways scrolling.

## What does not
- No accounts, no database, no server and no live updates.
- No tests.
- The page loads Bootstrap, Font Awesome and Google Fonts from CDNs, so it needs an internet connection. The Bootstrap and Font Awesome files are pinned with integrity hashes.

## Run it
Open `index.html` in a browser. Optionally, from this folder run `python -m http.server` and visit http://localhost:8000.

## Files
- `index.html`: the page and its styles
- `app.js`: sample data and behaviour

## Technologies
HTML, CSS, JavaScript, Bootstrap 5.3, Font Awesome 6 and Google Fonts (Poppins).

## What changed in this cleanup
- `Project_v4.html` was renamed to `index.html`.
- Real-looking names and stats were replaced with made-up samples, and the page now says so.
- Tournaments now have an ended state, and the countdown no longer shows negative numbers.
- The login no longer saves an email address in the browser. Old saved values are removed when the page loads.
- Missing image files (team logos and a hero photo) were replaced with a CSS badge and a gradient.
- Dead social links were removed.
