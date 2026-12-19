const matchesData = [
  {
    id: 1,
    initials: "MC",
    avatarBg: "#d5f2ee",
    avatarColor: "#117a70",
    name: "Maya Chen",
    role: "Product Designer · Singapore",
    score: "96%",
    teach: "UI/UX Design",
    learn: "React",
    rating: "4.9",
    swaps: 28,
    availability: "Tonight"
  },
  {
    id: 2,
    initials: "LM",
    avatarBg: "#fae8d4",
    avatarColor: "#9c5620",
    name: "Leo Martins",
    role: "Frontend Developer · Lisbon",
    score: "92%",
    teach: "React",
    learn: "System Design",
    rating: "4.8",
    swaps: 34,
    availability: "This weekend"
  },
  {
    id: 3,
    initials: "SR",
    avatarBg: "#e6e2f8",
    avatarColor: "#5441a8",
    name: "Sofia Rahman",
    role: "Cloud Engineer · London",
    score: "89%",
    teach: "Cloud & DevOps",
    learn: "UI/UX Design",
    rating: "5.0",
    swaps: 41,
    availability: "Tomorrow"
  }
];

let sortByScore = false;
const invitedIds = new Set();
const savedIds = new Set();

// Load skills saved from chooseSkill.html
function loadSavedPreferences() {
  const raw = localStorage.getItem("skillswap_preferences");
  const shareEl = document.getElementById("shareDisplay");
  const discussEl = document.getElementById("discussDisplay");

  if (!raw) return;

  try {
    const prefs = JSON.parse(raw);
    if (prefs.canShare && prefs.canShare.length) {
      shareEl.textContent = prefs.canShare.join(", ");
    }
    if (prefs.wantToDiscuss && prefs.wantToDiscuss.length) {
      discussEl.textContent = prefs.wantToDiscuss.join(", ");
    }
  } catch (err) {
    console.warn("Could not parse saved preferences", err);
  }
}

function renderMatches(list) {
  const grid = document.getElementById("matchesGrid");
  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = `<p style="color:#687d87;">No matches found for your search.</p>`;
    return;
  }

  list.forEach((person) => {
    const isInvited = invitedIds.has(person.id);
    const isSaved = savedIds.has(person.id);

    const card = document.createElement("article");
    card.className = "match-card";
    card.innerHTML = `
      <div class="card-person-row">
        <div class="person-avatar" style="background:${person.avatarBg};color:${person.avatarColor};">
          ${person.initials}
        </div>
        <div class="person-meta">
          <h3>${person.name}</h3>
          <p>${person.role}</p>
        </div>
        <span class="match-score">${person.score}</span>
      </div>

      <div>
        <span class="skill-group-label">CAN TEACH</span>
        <span class="tag-teach">${person.teach}</span>
      </div>

      <div>
        <span class="skill-group-label">WANTS TO DISCUSS</span>
        <span class="tag-learn">${person.learn}</span>
      </div>

      <div class="card-footer-meta">
        <span class="rating-text">&#9733; <strong>${person.rating}</strong> &middot; ${person.swaps} swaps</span>
        <span>${person.availability}</span>
      </div>

      <div class="card-actions">
        <button type="button" class="invite-btn ${isInvited ? "invited" : ""}" onclick="toggleInvite(${person.id})">
          ${isInvited ? "Invite sent" : "Invite to swap"}
        </button>
        <button type="button" class="save-btn ${isSaved ? "saved" : ""}" onclick="toggleSave(${person.id})" title="Save match">
          ${isSaved ? "&#128278;" : "&#128279;"}
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function getFilteredList() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  let filtered = matchesData.filter((p) =>
    p.name.toLowerCase().includes(query) ||
    p.role.toLowerCase().includes(query) ||
    p.teach.toLowerCase().includes(query) ||
    p.learn.toLowerCase().includes(query)
  );

  if (sortByScore) {
    filtered = [...filtered].sort((a, b) => parseInt(b.score) - parseInt(a.score));
  }
  return filtered;
}

function toggleInvite(id) {
  if (invitedIds.has(id)) {
    invitedIds.delete(id);
  } else {
    invitedIds.add(id);
  }
  renderMatches(getFilteredList());
}

function toggleSave(id) {
  if (savedIds.has(id)) {
    savedIds.delete(id);
  } else {
    savedIds.add(id);
  }
  renderMatches(getFilteredList());
}

document.getElementById("searchInput").addEventListener("input", () => {
  renderMatches(getFilteredList());
});

document.getElementById("filterToggleBtn").addEventListener("click", () => {
  sortByScore = !sortByScore;
  document.getElementById("filterToggleBtn").textContent = sortByScore
    ? "☰ Sorted: Highest Match"
    : "☰ Filters";
  renderMatches(getFilteredList());
});

loadSavedPreferences();
renderMatches(matchesData);