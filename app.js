// Indore Esports: college front-end project.
// Everything below is SAMPLE data. There is no backend: forms are demos and nothing is saved or sent.

// ---------- Sample data ----------
const DAY_MS = 24 * 60 * 60 * 1000;
const START_HOUR = 18; // sample tournaments start at 18:00 local time on their date

// Dates are relative to today so the page always shows both upcoming and ended examples.
function sampleDate(daysFromToday) {
  const d = new Date();
  d.setHours(START_HOUR, 0, 0, 0);
  return new Date(d.getTime() + daysFromToday * DAY_MS);
}

const tournaments = [
  { id: 1, name: "Sample Valorant Cup", game: "Valorant", prizePool: "Sample prize", start: sampleDate(30), slots: 16, icon: "fas fa-gamepad" },
  { id: 2, name: "Sample BGMI Battle", game: "BGMI", prizePool: "Sample prize", start: sampleDate(9), slots: 25, icon: "fas fa-crosshairs" },
  { id: 3, name: "Sample FIFA Showdown", game: "FIFA 24", prizePool: "Sample prize", start: sampleDate(-25), slots: 32, icon: "fas fa-futbol" },
  { id: 4, name: "Sample Valorant Open", game: "Valorant", prizePool: "Sample prize", start: sampleDate(-60), slots: 16, icon: "fas fa-gamepad" },
];

// Made-up handles. Any resemblance to real players is a coincidence.
const leaderboardData = [
  { rank: 1, player: "PixelPanda", game: "BGMI", points: 2500 },
  { rank: 2, player: "NovaStrike", game: "BGMI", points: 2300 },
  { rank: 3, player: "ByteWolf", game: "FIFA 24", points: 2100 },
  { rank: 4, player: "QuietComet", game: "Valorant", points: 2000 },
  { rank: 5, player: "RustyRocket", game: "BGMI", points: 1900 },
];

// Made-up teams and stats.
const teamsData = [
  { name: "Neon Foxes", wins: 12, tournaments: 20, players: 5 },
  { name: "Byte Wolves", wins: 9, tournaments: 18, players: 6 },
  { name: "Pixel Phoenix", wins: 7, tournaments: 15, players: 5 },
];

// ---------- Helpers ----------
function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else if (key === "style") node.style.cssText = value;
    else node.setAttribute(key, value);
  }
  for (const child of [].concat(children)) {
    if (child) node.append(child);
  }
  return node;
}

const isEnded = (t, now = Date.now()) => t.start.getTime() <= now;

function nextTournament(now = Date.now()) {
  return tournaments
    .filter((t) => !isEnded(t, now))
    .sort((a, b) => a.start - b.start)[0];
}

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

function showNotification(message, type) {
  const notification = document.getElementById("notification");
  notification.textContent = message;
  notification.className = `notification ${type} show`;
  setTimeout(() => notification.classList.remove("show"), 3000);
}

function hideModal(id) {
  bootstrap.Modal.getOrCreateInstance(document.getElementById(id)).hide();
}

// ---------- Tournaments ----------
function renderTournaments() {
  const search = document.getElementById("tournamentSearch").value.toLowerCase();
  const game = document.getElementById("gameFilter").value;
  const status = document.getElementById("statusFilter").value;
  const now = Date.now();

  const shown = tournaments
    .filter((t) => (t.name + " " + t.game).toLowerCase().includes(search))
    .filter((t) => !game || t.game === game)
    .filter((t) => !status || (status === "ended") === isEnded(t, now))
    // upcoming first (soonest first), then ended (most recent first)
    .sort((a, b) => {
      const ea = isEnded(a, now), eb = isEnded(b, now);
      if (ea !== eb) return ea ? 1 : -1;
      return ea ? b.start - a.start : a.start - b.start;
    });

  const container = document.getElementById("tournamentCards");
  container.replaceChildren();

  if (shown.length === 0) {
    container.append(el("p", { class: "text-center", text: "No tournaments match your search." }));
    return;
  }

  for (const t of shown) {
    const ended = isEnded(t, now);
    const button = el("button", {
      class: ended ? "btn btn-secondary mt-3" : "btn btn-warning mt-3",
      type: "button",
      text: ended ? "Ended" : "Register (demo)",
    });
    if (ended) button.disabled = true;
    else button.addEventListener("click", () => openTournamentRegistration(t.id));

    const card = el("div", { class: `tournament-card${ended ? " ended" : ""}` }, [
      el("i", { class: `${t.icon} mb-3`, style: "font-size: 2rem; color: var(--primary-color);" }),
      el("h5", { text: t.name }),
      el("p", { text: t.game }),
      ended ? el("span", { class: "badge bg-secondary mb-2", text: "Ended" }) : null,
      el("div", { class: "tournament-details" }, [
        el("p", { text: `Prize Pool: ${t.prizePool}` }),
        el("p", { text: `Date: ${t.start.toLocaleDateString()}` }),
        el("p", { text: ended ? "Registration closed" : `Available Slots: ${t.slots}` }),
      ]),
      button,
    ]);
    container.append(el("div", { class: "col-md-4 mb-4" }, card));
  }
}

function openTournamentRegistration(id) {
  const t = tournaments.find((x) => x.id === id);
  if (!t || isEnded(t)) return;
  const select = document.querySelector("#tournamentRegForm select");
  select.replaceChildren(el("option", { value: String(t.id), text: t.name }));
  bootstrap.Modal.getOrCreateInstance(document.getElementById("tournamentRegModal")).show();
}

// ---------- Leaderboard and teams ----------
function initializeLeaderboard() {
  const tbody = document.getElementById("leaderboardBody");
  tbody.replaceChildren(
    ...leaderboardData.map((p) =>
      el("tr", {}, [
        el("td", { text: String(p.rank) }),
        el("td", { text: p.player }),
        el("td", { text: p.game }),
        el("td", { text: String(p.points) }),
      ])
    )
  );
}

function initializeTeams() {
  const stat = (value, label) =>
    el("div", {}, [el("h5", { text: String(value) }), el("p", { text: label })]);
  document.getElementById("teamsContainer").replaceChildren(
    ...teamsData.map((team) =>
      el("div", { class: "col-md-4 mb-4" },
        el("div", { class: "team-card text-center" }, [
          el("div", { class: "team-badge mb-2", "aria-hidden": "true", text: initials(team.name) }),
          el("h4", { text: team.name }),
          el("div", { class: "team-stats" }, [
            stat(team.wins, "Wins"),
            stat(team.tournaments, "Tournaments"),
            stat(team.players, "Players"),
          ]),
        ])
      )
    )
  );
}

// ---------- Countdown ----------
let countdownTimer = null;

function initializeCountdown() {
  clearInterval(countdownTimer);
  const title = document.getElementById("countdownTitle");
  const items = document.getElementById("countdownItems");
  const target = nextTournament();

  if (!target) {
    title.textContent = "No upcoming tournament";
    items.style.display = "none";
    return;
  }

  title.textContent = `Next tournament: ${target.name}`;
  items.style.display = "";

  const parts = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds"),
  };

  function update() {
    const distance = target.start.getTime() - Date.now();
    if (distance <= 0) {
      // The tournament has started: refresh every status on the page.
      renderTournaments();
      initializeCountdown();
      return;
    }
    const pad = (n) => String(n).padStart(2, "0");
    parts.days.textContent = pad(Math.floor(distance / DAY_MS));
    parts.hours.textContent = pad(Math.floor((distance % DAY_MS) / 3600000));
    parts.minutes.textContent = pad(Math.floor((distance % 3600000) / 60000));
    parts.seconds.textContent = pad(Math.floor((distance % 60000) / 1000));
  }

  update();
  countdownTimer = setInterval(update, 1000);
}

// ---------- Demo forms: nothing is stored or sent ----------
function wireForms() {
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    showNotification("Demo: your message was not sent.", "success");
    e.target.reset();
  });
  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    showNotification("Demo: there are no accounts, nobody was logged in.", "success");
    e.target.reset();
    hideModal("loginModal");
  });
  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    showNotification("Demo: no account was created.", "success");
    e.target.reset();
    hideModal("registerModal");
  });
  document.getElementById("tournamentRegForm").addEventListener("submit", (e) => {
    e.preventDefault();
    showNotification("Demo: your team was not registered.", "success");
    e.target.reset();
    hideModal("tournamentRegModal");
  });
}

function initializeEventListeners() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (href !== "#" && !href.includes("Modal")) {
        const target = document.getElementById(href.substring(1));
        if (target) {
          e.preventDefault();
          window.scrollTo({ top: target.offsetTop - 70, behavior: "smooth" });
        }
      }
    });
  });
  window.addEventListener("scroll", () => {
    document.querySelector(".navbar").classList.toggle("navbar-scrolled", window.scrollY > 50);
  });
  for (const id of ["tournamentSearch", "gameFilter", "statusFilter"]) {
    document.getElementById(id).addEventListener(id === "tournamentSearch" ? "input" : "change", renderTournaments);
  }
  wireForms();
}

document.addEventListener("DOMContentLoaded", () => {
  // Older versions of this page saved an email and registrations in localStorage. Remove them.
  try {
    localStorage.removeItem("user");
    localStorage.removeItem("registrations");
  } catch (e) {
    // localStorage unavailable: nothing to clean up
  }
  renderTournaments();
  initializeLeaderboard();
  initializeTeams();
  initializeCountdown();
  initializeEventListeners();
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
  }, 600);
});
