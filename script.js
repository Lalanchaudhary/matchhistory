const matches = [
  {
    date: "1983-06-25",
    format: "ODI",
    teamA: "India",
    teamB: "West Indies",
    winner: "India",
    margin: "43 runs",
    venue: "Lord's, London",
    player: "Mohinder Amarnath",
    note: "India lifted its first Cricket World Cup."
  },
  {
    date: "1999-06-17",
    format: "ODI",
    teamA: "Australia",
    teamB: "South Africa",
    winner: "Tie",
    margin: "Australia advanced",
    venue: "Edgbaston, Birmingham",
    player: "Shane Warne",
    note: "A famous World Cup semi-final finished level."
  },
  {
    date: "2001-03-15",
    format: "Test",
    teamA: "India",
    teamB: "Australia",
    winner: "India",
    margin: "171 runs",
    venue: "Eden Gardens, Kolkata",
    player: "VVS Laxman",
    note: "India won after following on in a landmark Test."
  },
  {
    date: "2005-09-12",
    format: "Test",
    teamA: "England",
    teamB: "Australia",
    winner: "England",
    margin: "Series 2-1",
    venue: "The Oval, London",
    player: "Andrew Flintoff",
    note: "England reclaimed the Ashes in a classic series."
  },
  {
    date: "2007-09-24",
    format: "T20I",
    teamA: "India",
    teamB: "Pakistan",
    winner: "India",
    margin: "5 runs",
    venue: "Johannesburg",
    player: "Irfan Pathan",
    note: "The first ICC World T20 final ended in late drama."
  },
  {
    date: "2011-04-02",
    format: "ODI",
    teamA: "India",
    teamB: "Sri Lanka",
    winner: "India",
    margin: "6 wickets",
    venue: "Wankhede Stadium, Mumbai",
    player: "MS Dhoni",
    note: "India won the World Cup at home."
  },
  {
    date: "2015-03-29",
    format: "ODI",
    teamA: "Australia",
    teamB: "New Zealand",
    winner: "Australia",
    margin: "7 wickets",
    venue: "MCG, Melbourne",
    player: "James Faulkner",
    note: "Australia claimed its fifth ODI World Cup."
  },
  {
    date: "2019-07-14",
    format: "ODI",
    teamA: "England",
    teamB: "New Zealand",
    winner: "England",
    margin: "Boundary countback",
    venue: "Lord's, London",
    player: "Ben Stokes",
    note: "A tied final and tied Super Over decided the World Cup."
  },
  {
    date: "2021-01-19",
    format: "Test",
    teamA: "India",
    teamB: "Australia",
    winner: "India",
    margin: "3 wickets",
    venue: "The Gabba, Brisbane",
    player: "Rishabh Pant",
    note: "India chased 328 to win the Border-Gavaskar Trophy."
  },
  {
    date: "2022-11-13",
    format: "T20I",
    teamA: "England",
    teamB: "Pakistan",
    winner: "England",
    margin: "5 wickets",
    venue: "MCG, Melbourne",
    player: "Sam Curran",
    note: "England became T20 world champions."
  },
  {
    date: "2023-11-19",
    format: "ODI",
    teamA: "India",
    teamB: "Australia",
    winner: "Australia",
    margin: "6 wickets",
    venue: "Narendra Modi Stadium, Ahmedabad",
    player: "Travis Head",
    note: "Australia won the 2023 Cricket World Cup final."
  },
  {
    date: "2024-06-29",
    format: "T20I",
    teamA: "India",
    teamB: "South Africa",
    winner: "India",
    margin: "7 runs",
    venue: "Kensington Oval, Bridgetown",
    player: "Virat Kohli",
    note: "India won the 2024 ICC Men's T20 World Cup."
  }
];

const matchGrid = document.querySelector("#matchGrid");
const timelineList = document.querySelector("#timelineList");
const searchInput = document.querySelector("#searchInput");
const formatFilter = document.querySelector("#formatFilter");
const teamFilter = document.querySelector("#teamFilter");
const resetFilters = document.querySelector("#resetFilters");
const resultCount = document.querySelector("#resultCount");

function formatDate(dateValue) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(dateValue));
}

function getTeams() {
  return [...new Set(matches.flatMap((match) => [match.teamA, match.teamB]))].sort();
}

function renderTeamOptions() {
  getTeams().forEach((team) => {
    const option = document.createElement("option");
    option.value = team;
    option.textContent = team;
    teamFilter.append(option);
  });
}

function matchSearch(match, query) {
  const searchable = [
    match.teamA,
    match.teamB,
    match.winner,
    match.venue,
    match.player,
    match.note,
    match.format
  ].join(" ").toLowerCase();

  return searchable.includes(query.toLowerCase());
}

function getFilteredMatches() {
  const query = searchInput.value.trim();
  const format = formatFilter.value;
  const team = teamFilter.value;

  return matches.filter((match) => {
    const formatMatch = format === "all" || match.format === format;
    const teamMatch = team === "all" || match.teamA === team || match.teamB === team;
    const queryMatch = !query || matchSearch(match, query);

    return formatMatch && teamMatch && queryMatch;
  });
}

function renderMatches() {
  const filteredMatches = getFilteredMatches();
  matchGrid.innerHTML = "";
  resultCount.textContent = `Showing ${filteredMatches.length} of ${matches.length} matches`;

  if (!filteredMatches.length) {
    matchGrid.innerHTML = '<p class="venue">No matches found. Try another team, format, or search term.</p>';
    return;
  }

  filteredMatches
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .forEach((match) => {
      const card = document.createElement("article");
      card.className = "match-card";
      card.innerHTML = `
        <div class="match-meta">
          <span>${formatDate(match.date)}</span>
          <span class="format-pill">${match.format}</span>
        </div>
        <div class="teams">
          <span>${match.teamA}</span>
          <span class="versus">vs</span>
          <span>${match.teamB}</span>
        </div>
        <p class="venue">${match.venue}</p>
        <p class="player">Player: <strong>${match.player}</strong></p>
        <div class="winner-row">
          <span class="winner-dot"></span>
          <strong>${match.winner}</strong>
          <span>${match.margin}</span>
        </div>
      `;
      matchGrid.append(card);
    });
}

function renderStats() {
  const teams = getTeams();
  const venues = matches.reduce((counts, match) => {
    counts[match.venue] = (counts[match.venue] || 0) + 1;
    return counts;
  }, {});
  const topVenue = Object.entries(venues).sort((a, b) => b[1] - a[1])[0][0];

  document.querySelector("#totalMatches").textContent = matches.length;
  document.querySelector("#totalTeams").textContent = teams.length;
  document.querySelector("#biggestWin").textContent = "171 runs";
  document.querySelector("#topVenue").textContent = topVenue.split(",")[0];
}

function renderTimeline() {
  timelineList.innerHTML = "";

  matches
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .forEach((match) => {
      const item = document.createElement("article");
      item.className = "timeline-item";
      item.innerHTML = `
        <div class="timeline-year">${new Date(match.date).getFullYear()}</div>
        <div>
          <h3>${match.teamA} vs ${match.teamB}</h3>
          <p>${match.note} ${match.winner} won by ${match.margin} at ${match.venue}.</p>
        </div>
      `;
      timelineList.append(item);
    });
}

[searchInput, formatFilter, teamFilter].forEach((control) => {
  control.addEventListener("input", renderMatches);
});

resetFilters.addEventListener("click", () => {
  searchInput.value = "";
  formatFilter.value = "all";
  teamFilter.value = "all";
  renderMatches();
});

renderTeamOptions();
renderStats();
renderTimeline();
renderMatches();

const whatsappPopup = document.querySelector("#whatsappPopup");
const popupClose = document.querySelector("#popupClose");

function openWhatsappPopup() {
  whatsappPopup.classList.add("visible");
}

function closeWhatsappPopup() {
  whatsappPopup.classList.remove("visible");
}

popupClose.addEventListener("click", closeWhatsappPopup);
window.addEventListener("load", () => {
  window.setTimeout(openWhatsappPopup, 900);
});
