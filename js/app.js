/* ============================================================
   CSE Rocks — Live Schedule, Extra/Seminar Override & Ticker Sync
   ============================================================ */

const DEFAULT_CSE_NOTICES = [
  {
    id: "form-fillup",
    urgent: true,
    show_in_ticker: true,
    title: "জরুরি নোটিশ — ফর্ম ফিলাপ",
    deadline: "১০ ডিসেম্বর",
    body: "ফর্ম ফিলাপের লাস্ট ডেট ১০ ডিসেম্বর। ফর্ম ফিলাপের জন্য ৬ তলার ডকুমেন্টস থেকে ফরম সংগ্রহ করতে হবে।"
  }
];

const DEFAULT_CSE_HOMEWORK = [
  {
    id: "hw-1",
    type: "Presentation",
    subject: "English & Physics",
    title: "Presentation — Subjects: English & Physics",
    date_label: "9.12.26",
    due_iso: "2026-12-09T23:59:59",
    show_in_ticker: true
  },
  {
    id: "hw-2",
    type: "Assignment",
    subject: "SPL",
    title: "SPL Assignment — Chapter 1, 2, 3, 4 (Last 5 years all board question)",
    date_label: "8.12.26",
    due_iso: "2026-12-08T23:59:59",
    show_in_ticker: true
  },
  {
    id: "hw-3",
    type: "Lab Report",
    subject: "EEC",
    title: "EEC Lab Report — Determination of Characteristic Curve of a Diode",
    date_label: "8.12.26",
    due_iso: "2026-12-08T23:59:59",
    show_in_ticker: true
  },
  {
    id: "hw-4",
    type: "Assignment",
    subject: "Physics",
    title: "Physics Assignment — Suggestion Question",
    date_label: "15.12.2026",
    due_iso: "2026-12-15T23:59:59",
    show_in_ticker: true
  },
  {
    id: "hw-5",
    type: "Assignment",
    subject: "English",
    title: "English Assignment — 2 & 3 No question of last 10 years",
    date_label: "23.12.26",
    due_iso: "2026-12-23T23:59:59",
    show_in_ticker: true
  }
];

let CSE_ROCKS_NOTICE_ITEMS = [];

const CSE_ROCKS_SCHEDULE = {
  A: {
    baseRoom: "704",
    days: {
      0: [
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "SPL", room: "714", teacher: "Poly Bhoumik (PB)", eventType: "Regular Class" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "SPL Lab", room: "714", teacher: "Poly Bhoumik (PB)", eventType: "Regular Class" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "Calculus", room: "704", teacher: "Md Zakir Hossain (MZH)", eventType: "Regular Class" }
      ],
      1: [
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "Calculus", room: "704", teacher: "Md Zakir Hossain (MZH)", eventType: "Regular Class" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "EEC", room: "704", teacher: "Tanzum Sultana (TS)", eventType: "Regular Class" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "English", room: "704", teacher: "Sabrina Quadir (SQ)", eventType: "Regular Class" }
      ],
      2: [
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "Physics", room: "704", teacher: "Mubtasim Fuad Opee (MFO)", eventType: "Regular Class" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "SPL", room: "704", teacher: "Poly Bhoumik (PB)", eventType: "Regular Class" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "EEC Lab", room: "713", teacher: "Saidur Rahman (SR)", eventType: "Regular Class" }
      ],
      3: [
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "English", room: "704", teacher: "Sabrina Quadir (SQ)", eventType: "Regular Class" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "EEC", room: "704", teacher: "Tanzum Sultana (TS)", eventType: "Regular Class" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "Physics", room: "704", teacher: "Mubtasim Fuad Opee (MFO)", eventType: "Regular Class" }
      ]
    }
  },
  B: {
    baseRoom: "706",
    days: {
      0: [
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "Physics", room: "706", teacher: "Md. Parvezur Rahman Mahin (PRM)", eventType: "Regular Class" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "Calculus", room: "706", teacher: "Md. Imran Hossain (MIH)", eventType: "Regular Class" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "EEC", room: "706", teacher: "Saidur Rahman (SR)", eventType: "Regular Class" }
      ],
      1: [
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "English", room: "706", teacher: "Farjana Parvin (FP)", eventType: "Regular Class" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "Calculus", room: "706", teacher: "Md. Imran Hossain (MIH)", eventType: "Regular Class" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "EEC Lab", room: "713", teacher: "Saidur Rahman (SR)", eventType: "Regular Class" }
      ],
      2: [
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "SPL", room: "706", teacher: "Md. Mushfiqur Rahaman (MMR)", eventType: "Regular Class" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "EEC", room: "706", teacher: "Saidur Rahman (SR)", eventType: "Regular Class" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "Physics", room: "706", teacher: "Md. Parvezur Rahman Mahin (PRM)", eventType: "Regular Class" }
      ],
      3: [
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "English", room: "706", teacher: "Farjana Parvin (FP)", eventType: "Regular Class" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "SPL", room: "706", teacher: "Md. Mushfiqur Rahaman (MMR)", eventType: "Regular Class" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "SPL Lab", room: "714", teacher: "Md. Mushfiqur Rahaman (MMR)", eventType: "Regular Class" }
      ]
    }
  }
};

let activeHomeSection = localStorage.getItem("cse_rocks_section") || "A";
let isTodayListExpanded = false;
let isNoticeBoardExpanded = false;

function buildCombinedFeed(noticesList, hwList) {
  const sortedNotices = [...noticesList].sort(
    (a, b) => Number(Boolean(b.is_urgent ?? b.urgent)) - Number(Boolean(a.is_urgent ?? a.urgent))
  );
  const feed = [];

  sortedNotices.forEach((n, i) => {
    if (n.show_in_ticker === false) return;
    const isUrgent = Boolean(n.is_urgent ?? n.urgent);
    feed.push({
      id: n.id || `n-${i}`,
      urgent: isUrgent,
      tickerText: `${isUrgent ? "🚨 URGENT:" : "🔔 Notice:"} ${n.title}${n.deadline ? ` (Last Date: ${n.deadline})` : ""} — ${n.body}`,
      title: `${isUrgent ? "🚨" : "🔔"} ${n.title}`,
      lines: [
        n.deadline ? `<strong>Last Date:</strong> ${n.deadline}` : "",
        n.body
      ].filter(Boolean)
    });
  });

  hwList.forEach((h, i) => {
    if (h.show_in_ticker === false) return;
    const hwType = h.type || "Other";
    const dLabel = h.date_label || h.dateLabel || "";
    feed.push({
      id: h.id || `hw-${i}`,
      urgent: false,
      tickerText: `📌 ${hwType} (${h.subject}) — ${h.title}${dLabel ? ` | Due: ${dLabel}` : ""}`,
      title: `📌 ${hwType} • ${h.subject}`,
      lines: [
        dLabel ? `<strong>Due Date:</strong> ${dLabel}` : "",
        h.title
      ].filter(Boolean)
    });
  });

  feed.sort((a, b) => Number(Boolean(b.urgent)) - Number(Boolean(a.urgent)));
  CSE_ROCKS_NOTICE_ITEMS = feed;
}

function updateHeaderGreeting() {
  const el = document.getElementById("sdTimeGreeting");
  if (!el) return;
  const h = new Date().getHours();
  if (h >= 5 && h < 12) el.textContent = "Good Morning ☀️";
  else if (h >= 12 && h < 17) el.textContent = "Good Afternoon 👋";
  else if (h >= 17 && h < 21) el.textContent = "Good Evening 🌆";
  else el.textContent = "Good Night 🌙";
}

function ensureTickerKeyframes() {
  if (document.getElementById("cseRocksTickerStyle")) return;
  const style = document.createElement("style");
  style.id = "cseRocksTickerStyle";
  style.textContent = `
    @keyframes cseRocksTickerScroll {
      0% { transform: translate3d(0%, 0, 0); }
      100% { transform: translate3d(-50%, 0, 0); }
    }
    #tsNoticeTrack {
      display: inline-flex;
      white-space: nowrap;
      width: max-content;
      animation-play-state: running !important;
    }
    #tsNoticeTrack .cse-ticker-copy {
      padding-right: 52px;
      flex-shrink: 0;
    }
  `;
  document.head.appendChild(style);
}

function restartTickerAnimation(track, fullText) {
  track.style.animation = "none";
  track.style.willChange = "transform";
  void track.offsetWidth;

  const charCount = Math.max(40, fullText.length);
  const seconds = Math.min(115, Math.max(30, Math.round(charCount * 0.3)));
  track.style.animation = `cseRocksTickerScroll ${seconds}s linear infinite`;
}

function renderNoticeTicker() {
  const track = document.getElementById("tsNoticeTrack");
  const badgeIcon = document.getElementById("tsNoticeBadgeIcon");
  if (!track) return;

  ensureTickerKeyframes();

  const hasUrgent = CSE_ROCKS_NOTICE_ITEMS.some((item) => Boolean(item.urgent));
  if (badgeIcon) {
    badgeIcon.textContent = hasUrgent ? "🚨" : "⚡";
  }

  const combinedText = CSE_ROCKS_NOTICE_ITEMS.map((item) => item.tickerText).join("     •     ");
  track.innerHTML = `<span class="cse-ticker-copy">${combinedText}</span><span class="cse-ticker-copy" aria-hidden="true">${combinedText}</span>`;
  restartTickerAnimation(track, combinedText);
}

function renderExpandedNotices() {
  const expandedEl = document.getElementById("tsNoticeExpanded");
  const hintEl = document.getElementById("tsNoticeHint");
  const barEl = document.getElementById("todayNoticeBar");
  const trackEl = document.getElementById("tsNoticeTrack");
  if (!expandedEl) return;

  expandedEl.classList.toggle("is-open", isNoticeBoardExpanded);
  if (barEl) barEl.setAttribute("aria-expanded", String(isNoticeBoardExpanded));
  if (hintEl) hintEl.textContent = isNoticeBoardExpanded ? "close ▴" : "view ▾";

  if (trackEl) {
    trackEl.style.animationPlayState = "running";
    if (!isNoticeBoardExpanded) {
      renderNoticeTicker();
    }
  }

  if (!isNoticeBoardExpanded) {
    expandedEl.innerHTML = "";
    return;
  }

  expandedEl.innerHTML = CSE_ROCKS_NOTICE_ITEMS.map((item) => {
    const urgentClass = item.urgent ? "notice-detail-card--urgent" : "";
    const linesHtml = Array.isArray(item.lines)
      ? `<p class="notice-detail-card__body">${item.lines.join("<br>")}</p>`
      : "";
    return `
      <div class="notice-detail-card ${urgentClass}">
        <h3 class="notice-detail-card__title">${item.title}</h3>
        ${linesHtml}
      </div>
    `;
  }).join("");
}

window.toggleNoticeBoardExpand = function toggleNoticeBoardExpand() {
  isNoticeBoardExpanded = !isNoticeBoardExpanded;
  renderExpandedNotices();
};

function renderExpandedClasses(classes, totalMins) {
  const listEl = document.getElementById("tsDayClassesList");
  if (!listEl) return;

  listEl.classList.toggle("is-open", isTodayListExpanded);
  if (!isTodayListExpanded) {
    listEl.innerHTML = "";
    return;
  }

  if (!classes || !classes.length) {
    listEl.innerHTML = `<div class="today-strip__row"><span>No scheduled classes today</span><span>Sun–Wed Active</span></div>`;
    return;
  }

  listEl.innerHTML = classes
    .map((c) => {
      const isNow = totalMins >= c.startM && totalMins < c.endM;
      const evTag = c.eventType && c.eventType !== "Regular Class" ? ` [${c.eventType}]` : "";
      const who = c.conductor || c.teacher || "";
      return `
        <div class="today-strip__row ${isNow ? "is-current" : ""}">
          <span><strong>${c.subject}</strong>${evTag} • ${who} • Rm ${c.room}</span>
          <span>${c.time}</span>
        </div>
      `;
    })
    .join("");
}

function updateTodayStrip() {
  const dotEl = document.getElementById("tsLiveDot");
  const statusEl = document.getElementById("tsStatusLine");
  const subjEl = document.getElementById("tsSubjectTitle");
  const teacherEl = document.getElementById("tsTeacherLine");
  const numEl = document.getElementById("tsTimerNum");
  const unitEl = document.getElementById("tsTimerUnit");
  const fillEl = document.getElementById("tsProgressFill");
  const secBtn = document.getElementById("tsSectionToggle");

  if (!statusEl || !subjEl) return;
  if (secBtn) secBtn.textContent = `Sec ${activeHomeSection}`;

  const now = new Date();
  const dayIdx = now.getDay();
  const totalMins = now.getHours() * 60 + now.getMinutes();
  const secPack = CSE_ROCKS_SCHEDULE[activeHomeSection] || CSE_ROCKS_SCHEDULE.A;
  const todayClasses = (secPack.days[dayIdx] || []).filter((c) => c.eventType !== "Class Cancelled");

  renderExpandedClasses(todayClasses, totalMins);

  if (!todayClasses.length) {
    if (dotEl) dotEl.className = "today-strip__dot is-off";
    statusEl.textContent = `Off Day • Room ${secPack.baseRoom}`;
    subjEl.textContent = "No Classes Scheduled Today";
    if (teacherEl) teacherEl.textContent = "Next schedule starts Sunday at 11:40 AM";
    if (numEl) numEl.textContent = "0";
    if (unitEl) unitEl.textContent = "classes";
    if (fillEl) fillEl.style.width = "0%";
    return;
  }

  let liveCls = null;
  let nextCls = null;

  for (const c of todayClasses) {
    if (totalMins >= c.startM && totalMins < c.endM) {
      liveCls = c;
      break;
    }
    if (!nextCls && totalMins < c.startM) {
      nextCls = c;
    }
  }

  if (liveCls) {
    const elapsed = totalMins - liveCls.startM;
    const duration = liveCls.endM - liveCls.startM;
    const left = liveCls.endM - totalMins;
    const pct = Math.min(100, Math.max(8, Math.round((elapsed / duration) * 100)));
    const evLabel = liveCls.eventType && liveCls.eventType !== "Regular Class" ? `${liveCls.eventType} • ` : "";
    const presenter = liveCls.conductor || liveCls.teacher || "";

    if (dotEl) dotEl.className = "today-strip__dot";
    statusEl.textContent = `${evLabel}Live Now • Room ${liveCls.room}`;
    subjEl.textContent = liveCls.subject;
    if (teacherEl) teacherEl.textContent = `${presenter} • ${liveCls.time}`;

    if (left >= 60) {
      if (numEl) numEl.textContent = `${Math.floor(left / 60)}h ${left % 60}m`;
      if (unitEl) unitEl.textContent = "left";
    } else {
      if (numEl) numEl.textContent = `${left}`;
      if (unitEl) unitEl.textContent = "mins left";
    }
    if (fillEl) fillEl.style.width = `${pct}%`;
    return;
  }

  if (nextCls) {
    const wait = nextCls.startM - totalMins;
    const evLabel = nextCls.eventType && nextCls.eventType !== "Regular Class" ? `${nextCls.eventType} • ` : "";
    const presenter = nextCls.conductor || nextCls.teacher || "";

    if (dotEl) dotEl.className = "today-strip__dot is-upcoming";
    statusEl.textContent = `${evLabel}Upcoming • Room ${nextCls.room}`;
    subjEl.textContent = nextCls.subject;
    if (teacherEl) teacherEl.textContent = `${presenter} • ${nextCls.time}`;

    if (wait >= 60) {
      if (numEl) numEl.textContent = `${Math.floor(wait / 60)}h ${wait % 60}m`;
      if (unitEl) unitEl.textContent = "to start";
    } else {
      if (numEl) numEl.textContent = `${wait}`;
      if (unitEl) unitEl.textContent = "mins to start";
    }
    if (fillEl) fillEl.style.width = "16%";
    return;
  }

  if (dotEl) dotEl.className = "today-strip__dot is-off";
  statusEl.textContent = `Schedule Completed • Room ${secPack.baseRoom}`;
  subjEl.textContent = "All Classes Completed Today";
  if (teacherEl) teacherEl.textContent = `${todayClasses.length} session(s) listed today`;
  if (numEl) numEl.textContent = "Done";
  if (unitEl) unitEl.textContent = "for today";
  if (fillEl) fillEl.style.width = "100%";
}

window.toggleTodayScheduleList = function toggleTodayScheduleList() {
  isTodayListExpanded = !isTodayListExpanded;
  updateTodayStrip();
};

window.toggleHomeRoutineSection = function toggleHomeRoutineSection() {
  activeHomeSection = activeHomeSection === "A" ? "B" : "A";
  localStorage.setItem("cse_rocks_section", activeHomeSection);
  updateTodayStrip();
};

function applyDbRoutineSlots(dbRoutine) {
  if (!Array.isArray(dbRoutine) || !dbRoutine.length) return;

  dbRoutine.forEach((slot) => {
    const sec = slot.section === "B" ? "B" : "A";
    const d = Number(slot.day_index);
    const evType = slot.event_type || "Regular Class";
    if (!CSE_ROCKS_SCHEDULE[sec].days[d]) CSE_ROCKS_SCHEDULE[sec].days[d] = [];

    if (evType === "Class Replacement" || evType === "Class Cancelled") {
      CSE_ROCKS_SCHEDULE[sec].days[d] = CSE_ROCKS_SCHEDULE[sec].days[d].filter(
        (item) => !(Number(item.startM) === Number(slot.start_m) && Number(item.endM) === Number(slot.end_m))
      );
      if (evType === "Class Cancelled") return;
    }

    CSE_ROCKS_SCHEDULE[sec].days[d].push({
      startM: Number(slot.start_m),
      endM: Number(slot.end_m),
      time: slot.time_label,
      subject: slot.subject,
      room: slot.room,
      teacher: slot.teacher,
      conductor: slot.conductor || "",
      eventType: evType
    });
  });

  Object.keys(CSE_ROCKS_SCHEDULE).forEach((sec) => {
    Object.keys(CSE_ROCKS_SCHEDULE[sec].days).forEach((d) => {
      CSE_ROCKS_SCHEDULE[sec].days[d].sort((a, b) => a.startM - b.startM);
    });
  });
}

async function syncAllLiveData() {
  buildCombinedFeed(DEFAULT_CSE_NOTICES, DEFAULT_CSE_HOMEWORK);
  renderNoticeTicker();
  renderExpandedNotices();

  if (typeof sbSelect !== "function" || !isSupabaseConfigured()) return;

  try {
    const [dbNotices, dbHw, dbRoutine] = await Promise.all([
      sbSelect("notices").catch(() => null),
      sbSelect("homework").catch(() => null),
      sbSelect("routine_slots", "start_m.asc").catch(() => null)
    ]);

    const finalNotices = Array.isArray(dbNotices) && dbNotices.length ? dbNotices : DEFAULT_CSE_NOTICES;
    const finalHw = Array.isArray(dbHw) && dbHw.length ? dbHw : DEFAULT_CSE_HOMEWORK;
    buildCombinedFeed(finalNotices, finalHw);
    renderNoticeTicker();
    renderExpandedNotices();

    applyDbRoutineSlots(dbRoutine);
    updateTodayStrip();
  } catch (_) {}
}

function initCseRocksHome() {
  updateHeaderGreeting();
  updateTodayStrip();
  syncAllLiveData();

  setInterval(() => {
    updateHeaderGreeting();
    updateTodayStrip();
  }, 30000);
}

document.addEventListener("DOMContentLoaded", () => {
  initCseRocksHome();
});