/* ============================================================
   CSE Rocks — Live Schedule, Extra/Seminar Override & Ticker Sync
   ============================================================ */

const DEFAULT_CSE_NOTICES = [
  {
    id: "form-fillup",
    section: "ALL",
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
    section: "A",
    type: "Presentation",
    subject: "English & Physics",
    title: "Presentation — Subjects: English & Physics",
    date_label: "9.12.26 (02:30 PM)",
    due_iso: "2026-12-09T14:30:00",
    show_in_ticker: true
  },
  {
    id: "hw-2",
    section: "A",
    type: "Assignment",
    subject: "SPL",
    title: "SPL Assignment — Chapter 1, 2, 3, 4 (Last 5 years all board question)",
    date_label: "8.12.26 (11:40 AM)",
    due_iso: "2026-12-08T11:40:00",
    show_in_ticker: true
  },
  {
    id: "hw-3",
    section: "A",
    type: "Lab Report",
    subject: "EEC Lab",
    title: "EEC Lab Report — Determination of Characteristic Curve of a Diode",
    date_label: "8.12.26 (02:30 PM)",
    due_iso: "2026-12-08T14:30:00",
    show_in_ticker: true
  },
  {
    id: "hw-4",
    section: "A",
    type: "Assignment",
    subject: "Physics",
    title: "Physics Assignment — Suggestion Question",
    date_label: "15.12.26 (11:40 AM)",
    due_iso: "2026-12-15T11:40:00",
    show_in_ticker: true
  },
  {
    id: "hw-5",
    section: "A",
    type: "Assignment",
    subject: "English",
    title: "English Assignment — 2 & 3 No question of last 10 years",
    date_label: "23.12.26 (02:30 PM)",
    due_iso: "2026-12-23T14:30:00",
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
let latestDbRoutineRows = [];
let loadedNoticesCache = [...DEFAULT_CSE_NOTICES];
let loadedHwCache = [...DEFAULT_CSE_HOMEWORK];

function getDayOverridesForSection(sec, dayIdx) {
  return (latestDbRoutineRows || []).filter(
    (r) => (r.section || "A") === sec && Number(r.day_index) === Number(dayIdx)
  );
}

function getDisplayedOverrideSlot(sec, dayIdx, totalMins) {
  const dayRows = getDayOverridesForSection(sec, dayIdx).filter((r) => Boolean(r.show_in_display));
  if (!dayRows.length) return null;

  const activeNow = dayRows.find((r) => totalMins >= Number(r.start_m) && totalMins < Number(r.end_m));
  if (activeNow) return activeNow;

  const upcoming = dayRows.find((r) => totalMins < Number(r.start_m));
  return upcoming || dayRows[dayRows.length - 1];
}

function buildCombinedFeed(noticesList, hwList) {
  const filteredNotices = (noticesList || []).filter(
    (n) => !n.section || n.section === "ALL" || n.section === activeHomeSection
  );
  const sortedNotices = [...filteredNotices].sort(
    (a, b) => Number(Boolean(b.is_urgent ?? b.urgent)) - Number(Boolean(a.is_urgent ?? a.urgent))
  );
  const feed = [];

  sortedNotices.forEach((n, i) => {
    if (n.show_in_ticker === false) return;
    const isUrgent = Boolean(n.is_urgent ?? n.urgent);
    feed.push({
      id: n.id || `n-${i}`,
      urgent: isUrgent,
      tickerText: `${isUrgent ? "🚨 URGENT:" : "🔔 Notice:"} ${n.title}${n.deadline ? ` (Last Date: ${n.deadline})` : ""} — ${String(n.body || "").replace(/\r?\n/g, " ")}`,
      title: `${isUrgent ? "🚨" : "🔔"} ${n.title}`,
      lines: [
        n.deadline ? `<strong>Last Date:</strong> ${n.deadline}` : "",
        String(n.body || "").replace(/\r?\n/g, "<br>")
      ].filter(Boolean)
    });
  });

  const filteredHw = (hwList || []).filter((h) => !h.section || h.section === activeHomeSection);

  filteredHw.forEach((h, i) => {
    if (h.show_in_ticker === false) return;
    const hwType = h.type || "Other";
    const dLabel = h.date_label || h.dateLabel || "";
    feed.push({
      id: h.id || `hw-${i}`,
      urgent: false,
      tickerText: `📌 ${hwType} (${h.subject}) — ${String(h.title || "").replace(/\r?\n/g, " ")}${dLabel ? ` | Due: ${dLabel}` : ""}`,
      title: `📌 ${hwType} • ${h.subject}`,
      lines: [
        dLabel ? `<strong>Due Date:</strong> ${dLabel}` : "",
        String(h.title || "").replace(/\r?\n/g, "<br>")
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
    .cse-right-stack {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
      flex-shrink: 0;
    }
    .today-strip__sec-btn {
      display: inline-flex;
      align-items: center;
      padding: 3px;
      gap: 2px;
      border-radius: 999px;
      border: 1.5px solid rgba(255, 255, 255, 0.28);
      background: rgba(15, 23, 42, 0.45);
      cursor: pointer;
    }
    .cse-sec-seg {
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 0.7rem;
      font-weight: 800;
      color: #cbd5e1;
      transition: all 0.15s ease;
    }
    .cse-sec-seg.is-active {
      background: #ffffff;
      color: #0f172a;
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.25);
    }
    .today-notice-expanded.is-open {
      display: block !important;
    }
  `;
  document.head.appendChild(style);
}

function positionSectionToggleTopRight() {
  ensureTickerKeyframes();
  const secBtn = document.getElementById("tsSectionToggle");
  const numEl = document.getElementById("tsTimerNum");
  if (!secBtn || !numEl) return;

  const timerBox = numEl.closest(".today-strip__timer") || numEl.parentElement;
  if (!timerBox) return;

  let stackWrap = document.getElementById("cseRightColumnStack");
  if (!stackWrap) {
    stackWrap = document.createElement("div");
    stackWrap.id = "cseRightColumnStack";
    stackWrap.className = "cse-right-stack";
    timerBox.parentNode.insertBefore(stackWrap, timerBox);
    stackWrap.appendChild(secBtn);
    stackWrap.appendChild(timerBox);
  }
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
  expandedEl.style.display = isNoticeBoardExpanded ? "block" : "none";
  if (barEl) barEl.setAttribute("aria-expanded", String(isNoticeBoardExpanded));
  if (hintEl) hintEl.textContent = isNoticeBoardExpanded ? "close ▴" : "view ▾";

  if (trackEl) {
    trackEl.style.animationPlayState = "running";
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

function applySingleStripTheme(modeOrNull) {
  const card = document.getElementById("todayStripCard");
  if (!card) return;
  card.classList.remove("is-display-seminar", "is-display-cancelled", "is-display-hold", "is-display-extra");
  if (modeOrNull === "Seminar") card.classList.add("is-display-seminar");
  else if (modeOrNull === "Class Cancelled") card.classList.add("is-display-cancelled");
  else if (modeOrNull === "Class Hold") card.classList.add("is-display-hold");
  else if (modeOrNull === "Extra Class") card.classList.add("is-display-extra");
}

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
      const isCancelled = c.eventType === "Class Cancelled";
      const evTag = c.eventType && c.eventType !== "Regular Class" ? ` [${c.eventType}]` : "";
      const reasonTag = c.conductor ? ` (${c.conductor})` : "";
      const who = c.teacher || "";
      const label = isCancelled
        ? `${c.subject} Class Cancelled${reasonTag}`
        : `<strong>${c.subject}</strong>${evTag}${reasonTag}${who ? ` • ${who}` : ""}${c.room ? ` • Rm ${c.room}` : ""}`;
      return `
        <div class="today-strip__row ${isNow ? "is-current" : ""}">
          <span>${label}</span>
          <span>${c.time}</span>
        </div>
      `;
    })
    .join("");
}

function updateTodayStrip() {
  positionSectionToggleTopRight();

  const dotEl = document.getElementById("tsLiveDot");
  const statusEl = document.getElementById("tsStatusLine");
  const subjEl = document.getElementById("tsSubjectTitle");
  const teacherEl = document.getElementById("tsTeacherLine");
  const numEl = document.getElementById("tsTimerNum");
  const unitEl = document.getElementById("tsTimerUnit");
  const fillEl = document.getElementById("tsProgressFill");
  const secBtn = document.getElementById("tsSectionToggle");

  if (!statusEl || !subjEl) return;
  if (secBtn) {
    secBtn.innerHTML = `
      <span class="cse-sec-seg ${activeHomeSection === "A" ? "is-active" : ""}">Sec A</span>
      <span class="cse-sec-seg ${activeHomeSection === "B" ? "is-active" : ""}">Sec B</span>
    `;
    secBtn.title = "Switch Section A / B";
  }

  const now = new Date();
  const dayIdx = now.getDay();
  const totalMins = now.getHours() * 60 + now.getMinutes();
  const secPack = CSE_ROCKS_SCHEDULE[activeHomeSection] || CSE_ROCKS_SCHEDULE.A;

  const extraBox = document.getElementById("cseDisplayHighlightBox");
  if (extraBox) extraBox.remove();

  const displayOverride = getDisplayedOverrideSlot(activeHomeSection, dayIdx, totalMins);
  const dayOverrides = getDayOverridesForSection(activeHomeSection, dayIdx);
  const cancelledSlot = dayOverrides.find((r) => r.event_type === "Class Cancelled");
  const allDayClasses = secPack.days[dayIdx] || [];
  const activeDayClasses = allDayClasses.filter((c) => c.eventType !== "Class Cancelled");

  renderExpandedClasses(allDayClasses, totalMins);

  if (displayOverride) {
    const startM = Number(displayOverride.start_m) || 0;
    const endM = Number(displayOverride.end_m) || startM + 60;
    const isLiveNow = totalMins >= startM && totalMins < endM;
    const isBeforeStart = totalMins < startM;
    const reasonOrHost = displayOverride.conductor || displayOverride.teacher || "";
    const evType = displayOverride.event_type || "Seminar";
    const evPrefix =
      evType === "Seminar" ? "🎤 Seminar" :
      evType === "Class Cancelled" ? "🚫 Class Cancelled" :
      evType === "Class Hold" ? "⏸️ Class Hold" :
      evType === "Extra Class" ? "➕ Extra Class" : `🔄 ${evType}`;

    applySingleStripTheme(evType);
    if (dotEl) dotEl.className = isLiveNow ? "today-strip__dot" : "today-strip__dot is-upcoming";
    statusEl.textContent = `${evPrefix} • ${isLiveNow ? "Live Now" : isBeforeStart ? "Scheduled" : "Featured"} • Rm ${displayOverride.room || secPack.baseRoom}`;
    subjEl.textContent = evType === "Class Cancelled" ? `${displayOverride.subject} Class Cancelled` : displayOverride.subject;
    if (teacherEl) teacherEl.textContent = `${reasonOrHost ? `${reasonOrHost} • ` : ""}${displayOverride.time_label || ""}`;

    if (isLiveNow) {
      const elapsed = totalMins - startM;
      const duration = Math.max(1, endM - startM);
      const left = Math.max(0, endM - totalMins);
      const pct = Math.min(100, Math.max(8, Math.round((elapsed / duration) * 100)));
      if (numEl) numEl.textContent = left >= 60 ? `${Math.floor(left / 60)}h ${left % 60}m` : `${left}`;
      if (unitEl) unitEl.textContent = left >= 60 ? "left" : "mins left";
      if (fillEl) fillEl.style.width = `${pct}%`;
    } else if (isBeforeStart) {
      const wait = startM - totalMins;
      if (numEl) numEl.textContent = wait >= 60 ? `${Math.floor(wait / 60)}h ${wait % 60}m` : `${wait}`;
      if (unitEl) unitEl.textContent = wait >= 60 ? "to start" : "mins to start";
      if (fillEl) fillEl.style.width = "16%";
    } else {
      if (numEl) numEl.textContent = "Live";
      if (unitEl) unitEl.textContent = "display";
      if (fillEl) fillEl.style.width = "100%";
    }
    return;
  }

  applySingleStripTheme(null);

  if (!activeDayClasses.length) {
    if (dotEl) dotEl.className = "today-strip__dot is-off";
    if (cancelledSlot) {
      const reasonTxt = cancelledSlot.conductor ? ` (${cancelledSlot.conductor})` : "";
      statusEl.textContent = `${cancelledSlot.subject} Class Cancelled${reasonTxt} • Room ${cancelledSlot.room || secPack.baseRoom}`;
      subjEl.textContent = `${cancelledSlot.subject} Class Cancelled`;
      if (teacherEl) teacherEl.textContent = `${cancelledSlot.time_label || ""}${reasonTxt}`;
    } else {
      statusEl.textContent = `Off Day • Room ${secPack.baseRoom}`;
      subjEl.textContent = "No Classes Scheduled Today";
      if (teacherEl) teacherEl.textContent = "Next schedule starts Sunday at 11:40 AM";
    }
    if (numEl) numEl.textContent = "0";
    if (unitEl) unitEl.textContent = "classes";
    if (fillEl) fillEl.style.width = "0%";
    return;
  }

  let liveCls = null;
  let nextCls = null;

  for (const c of activeDayClasses) {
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
    const cancelPrefix = cancelledSlot
      ? `${cancelledSlot.subject} Class Cancelled${cancelledSlot.conductor ? ` (${cancelledSlot.conductor})` : ""} • `
      : "";
    statusEl.textContent = `${cancelPrefix}${evLabel}Upcoming • Room ${nextCls.room}`;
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
  statusEl.textContent = cancelledSlot
    ? `${cancelledSlot.subject} Class Cancelled${cancelledSlot.conductor ? ` (${cancelledSlot.conductor})` : ""} • Room ${secPack.baseRoom}`
    : `Schedule Completed • Room ${secPack.baseRoom}`;
  subjEl.textContent = "All Classes Completed Today";
  if (teacherEl) teacherEl.textContent = `${activeDayClasses.length} session(s) listed today`;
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
  buildCombinedFeed(loadedNoticesCache, loadedHwCache);
  renderNoticeTicker();
  renderExpandedNotices();
  updateTodayStrip();
};

function applyDbRoutineSlots(dbRoutine) {
  latestDbRoutineRows = Array.isArray(dbRoutine) ? dbRoutine : [];
  if (!latestDbRoutineRows.length) return;

  latestDbRoutineRows.forEach((slot) => {
    const sec = slot.section === "B" ? "B" : "A";
    const d = Number(slot.day_index);
    const evType = slot.event_type || "Regular Class";
    if (!CSE_ROCKS_SCHEDULE[sec].days[d]) CSE_ROCKS_SCHEDULE[sec].days[d] = [];

    if (evType === "Class Replacement" || evType === "Class Hold") {
      CSE_ROCKS_SCHEDULE[sec].days[d] = CSE_ROCKS_SCHEDULE[sec].days[d].filter(
        (item) => !(Number(item.startM) === Number(slot.start_m) && Number(item.endM) === Number(slot.end_m))
      );
    } else if (evType === "Class Cancelled") {
      CSE_ROCKS_SCHEDULE[sec].days[d] = CSE_ROCKS_SCHEDULE[sec].days[d].filter(
        (item) => !(Number(item.startM) === Number(slot.start_m) && Number(item.endM) === Number(slot.end_m) && item.eventType !== "Class Cancelled")
      );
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
  loadedNoticesCache = [...DEFAULT_CSE_NOTICES];
  loadedHwCache = [...DEFAULT_CSE_HOMEWORK];
  buildCombinedFeed(loadedNoticesCache, loadedHwCache);
  renderNoticeTicker();
  renderExpandedNotices();

  if (typeof sbSelect !== "function" || !isSupabaseConfigured()) return;

  try {
    const [dbNotices, dbHw, dbRoutine] = await Promise.all([
      sbSelect("notices").catch(() => null),
      sbSelect("homework").catch(() => null),
      sbSelect("routine_slots", "start_m.asc").catch(() => null)
    ]);

    loadedNoticesCache = Array.isArray(dbNotices) && dbNotices.length ? dbNotices : DEFAULT_CSE_NOTICES;
    loadedHwCache = Array.isArray(dbHw) && dbHw.length ? dbHw : DEFAULT_CSE_HOMEWORK;
    buildCombinedFeed(loadedNoticesCache, loadedHwCache);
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