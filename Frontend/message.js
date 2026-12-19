// Sample conversations matching the screenshot
const conversations = [
  {
    id: 1,
    name: "Maya Chen",
    initials: "MC",
    avatarBg: "#d7f2ec",
    online: true,
    time: "Now",
    preview: "Voice message · 0:18",
    roleText: "Online · Your UI/UX Design partner",
    teachSkill: "UI/UX Design",
    learnSkill: "Spanish",
    messages: [
      {
        type: "incoming",
        text: "Hi Alex! I'd love to trade some Spanish conversation for a design critique.",
        time: "10:24"
      },
      {
        type: "outgoing",
        text: "That sounds perfect. I'm working on a mobile onboarding flow we could look at.",
        time: "10:26",
        seen: true
      },
      {
        type: "incoming",
        isVoice: true,
        duration: "0:18",
        time: "10:28"
      }
    ]
  },
  {
    id: 2,
    name: "Leo Martins",
    initials: "LM",
    avatarBg: "#fdf0c9",
    online: true,
    time: "Tue",
    preview: "Sounds great, see you then!",
    roleText: "Online · Your React partner",
    teachSkill: "React",
    learnSkill: "Photography",
    messages: [
      {
        type: "incoming",
        text: "Hey! Are we still on for Saturday afternoon?",
        time: "Tue 2:10"
      },
      {
        type: "outgoing",
        text: "Yes, definitely! I prepared a few questions about hooks.",
        time: "Tue 2:15",
        seen: true
      },
      {
        type: "incoming",
        text: "Sounds great, see you then!",
        time: "Tue 2:18"
      }
    ]
  },
  {
    id: 3,
    name: "Sofia Rahman",
    initials: "SR",
    avatarBg: "#e3e8ff",
    online: false,
    time: "Tue",
    preview: "Sounds great, see you then!",
    roleText: "Last seen 2h ago · Your Spanish partner",
    teachSkill: "Spanish",
    learnSkill: "Product Design",
    messages: [
      {
        type: "outgoing",
        text: "Looking forward to our Spanish conversation session on June 18!",
        time: "Tue 9:40",
        seen: true
      },
      {
        type: "incoming",
        text: "Sounds great, see you then!",
        time: "Tue 9:55"
      }
    ]
  }
];

let activeConvId = 1;

const conversationListEl = document.getElementById("conversationList");
const convSearchEl = document.getElementById("convSearch");
const chatMessagesEl = document.getElementById("chatMessages");
const chatHeaderAvatarEl = document.getElementById("chatHeaderAvatar");
const chatHeaderNameEl = document.getElementById("chatHeaderName");
const chatHeaderStatusEl = document.getElementById("chatHeaderStatus");
const swapBannerTextEl = document.getElementById("swapBannerText");
const messageFormEl = document.getElementById("messageForm");
const messageInputEl = document.getElementById("messageInput");

const toastEl = document.getElementById("liveToast");
const toastMessageEl = document.getElementById("toastMessage");
const toast = new bootstrap.Toast(toastEl);

function showToast(msg) {
  toastMessageEl.textContent = msg;
  toast.show();
}

// Render left conversation list
function renderConversations(filter = "") {
  const q = filter.trim().toLowerCase();
  const filtered = conversations.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.preview.toLowerCase().includes(q)
  );

  conversationListEl.innerHTML = "";

  filtered.forEach((conv) => {
    const item = document.createElement("div");
    item.className = `conv-item d-flex align-items-center justify-content-between ${
      conv.id === activeConvId ? "active" : ""
    }`;

    item.innerHTML = `
      <div class="d-flex align-items-center gap-3 overflow-hidden">
        <div class="avatar-circle position-relative" style="background-color: ${conv.avatarBg};">
          ${conv.initials}
          ${conv.online ? '<span class="status-dot"></span>' : ""}
        </div>
        <div class="overflow-hidden">
          <div class="fw-bold text-navy small">${conv.name}</div>
          <div class="conv-preview">${conv.preview}</div>
        </div>
      </div>
      <div class="text-muted x-small align-self-start">${conv.time}</div>
    `;

    item.addEventListener("click", () => {
      activeConvId = conv.id;
      renderConversations(convSearchEl.value);
      renderActiveChat();
    });

    conversationListEl.appendChild(item);
  });
}

// Render right chat panel
function renderActiveChat() {
  const conv = conversations.find((c) => c.id === activeConvId);
  if (!conv) return;

  chatHeaderAvatarEl.textContent = conv.initials;
  chatHeaderAvatarEl.style.backgroundColor = conv.avatarBg;
  chatHeaderNameEl.textContent = conv.name;
  chatHeaderStatusEl.textContent = conv.roleText;

  swapBannerTextEl.innerHTML = `
    <strong class="text-navy">${conv.teachSkill}</strong> for
    <strong class="text-navy">${conv.learnSkill}</strong>
    <span class="text-muted">· Request accepted</span>
  `;

  chatMessagesEl.innerHTML = `<div class="date-divider">TODAY</div>`;

  const heights = [8, 14, 20, 12, 18, 24, 15, 10, 20, 14, 22, 16, 10, 18, 12, 8];

  conv.messages.forEach((msg) => {
    const row = document.createElement("div");
    row.className = `msg-row ${msg.type}`;

    if (msg.isVoice) {
      const bars = heights
        .map(
          (h, idx) =>
            `<span class="wave-bar ${idx < 7 ? "active" : ""}" style="height:${h}px"></span>`
        )
        .join("");

      row.innerHTML = `
        <div class="msg-bubble voice-bubble">
          <button type="button" class="voice-play-btn" onclick="showToast('Playing voice message (${msg.duration})')">
            <i class="bi bi-play-fill"></i>
          </button>
          <div class="waveform">${bars}</div>
          <span class="small text-muted fw-medium">${msg.duration}</span>
        </div>
        <div class="msg-meta">${msg.time}</div>
      `;
    } else {
      row.innerHTML = `
        <div class="msg-bubble">${escapeHtml(msg.text)}</div>
        <div class="msg-meta">${msg.time}${msg.seen ? " · Seen" : ""}</div>
      `;
    }

    chatMessagesEl.appendChild(row);
  });

  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

// Escape HTML for safety
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Send new message
messageFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = messageInputEl.value.trim();
  if (!text) return;

  const conv = conversations.find((c) => c.id === activeConvId);
  if (!conv) return;

  const now = new Date();
  const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;

  conv.messages.push({
    type: "outgoing",
    text,
    time: timeStr,
    seen: false
  });
  conv.preview = text;
  conv.time = "Now";

  messageInputEl.value = "";
  renderConversations(convSearchEl.value);
  renderActiveChat();
});

// Search conversations
convSearchEl.addEventListener("input", (e) => {
  renderConversations(e.target.value);
});

// Button handlers
document.getElementById("videoCallBtn").addEventListener("click", () => {
  const conv = conversations.find((c) => c.id === activeConvId);
  showToast(`Starting video call with ${conv.name}...`);
});

document.getElementById("planSessionBtn").addEventListener("click", () => {
  const conv = conversations.find((c) => c.id === activeConvId);
  showToast(`Opening session planner for ${conv.name}...`);
});

document.getElementById("attachBtn").addEventListener("click", () => {
  showToast("Attach file dialog opened.");
});

document.getElementById("micBtn").addEventListener("click", () => {
  showToast("Voice recording started...");
});

// Initial render
renderConversations();
renderActiveChat();