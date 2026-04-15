// ─── State ────────────────────────────────────────────────────────────────────
const STATE_KEY = "stride-strong-v1";

function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    started: false,
    startDate: null,
    completedWorkouts: [], // indices into WORKOUT_SCHEDULE
    currentWorkoutIndex: null,
    planPhaseTab: 0
  };
}

function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

let state = loadState();

// ─── Active workout session state ─────────────────────────────────────────────
let activeSession = null; // { scheduleIndex, exerciseStates: [{setsDone, reps}], startTime }

// ─── App ──────────────────────────────────────────────────────────────────────
const App = {

  init() {
    if (!state.started) {
      this.showScreen("splash");
    } else {
      this.showScreen("home");
      this.renderHome();
    }
    this.renderPlan();
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  },

  showScreen(name) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    const el = document.getElementById("screen-" + name);
    if (el) el.classList.add("active");
    if (name === "home") this.renderHome();
    if (name === "progress") this.renderProgress();
    // Update nav
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    const navMap = { home: 0, plan: 1, progress: 2 };
    const navIdx = navMap[name];
    if (navIdx !== undefined) {
      document.querySelectorAll(".nav-btn")[navIdx]?.classList.add("active");
    }
  },

  startProgram() {
    state.started = true;
    state.startDate = new Date().toISOString();
    state.completedWorkouts = [];
    saveState();
    this.showScreen("home");
    this.renderHome();
  },

  // ── Home ──────────────────────────────────────────────────────────────────
  renderHome() {
    const hour = new Date().getHours();
    let greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    document.getElementById("home-greeting").textContent = greeting;

    const nextIdx = this.getNextWorkoutIndex();
    const phaseBadge = document.getElementById("home-phase-badge");

    if (nextIdx === null) {
      // Program complete
      phaseBadge.textContent = "Program complete 🎉";
      phaseBadge.className = "week-phase-badge done";
      document.getElementById("nw-day").textContent = "You did it!";
      document.getElementById("nw-detail").textContent = "All 20 workouts completed.";
      document.getElementById("nw-btn").style.display = "none";
      document.getElementById("next-workout-card").classList.add("done");
    } else {
      const sched = WORKOUT_SCHEDULE[nextIdx];
      const phase = PHASES[sched.phaseIndex];
      const dayData = phase.days[sched.dayIndex];
      phaseBadge.textContent = `Week ${sched.week} · ${phase.label}`;
      phaseBadge.className = "week-phase-badge";
      document.getElementById("nw-day").textContent = `${sched.day} — ${dayData.title}`;
      document.getElementById("nw-detail").textContent = `${dayData.exercises.length} exercises · ${phase.intensity}`;
      document.getElementById("nw-btn").style.display = "";
      document.getElementById("nw-btn").textContent = "Start ›";
    }

    this.renderWeekCards();
    this.renderStats();
    this.renderPhaseStrip();
  },

  renderWeekCards() {
    const container = document.getElementById("week-cards");
    const nextIdx = this.getNextWorkoutIndex();
    // Show current week's workouts
    const currentWeek = nextIdx !== null ? WORKOUT_SCHEDULE[nextIdx].week : WORKOUT_SCHEDULE[WORKOUT_SCHEDULE.length-1].week;
    const weekWorkouts = WORKOUT_SCHEDULE.map((s, i) => ({ ...s, idx: i })).filter(s => s.week === currentWeek);
    container.innerHTML = weekWorkouts.map(s => {
      const done = state.completedWorkouts.includes(s.idx);
      const isNext = s.idx === nextIdx;
      const phase = PHASES[s.phaseIndex];
      const day = phase.days[s.dayIndex];
      return `<div class="week-card ${done ? 'done' : ''} ${isNext ? 'next' : ''}">
        <div class="wc-status">${done ? '✓' : (isNext ? '→' : '○')}</div>
        <div class="wc-day">${s.day.slice(0,3)}</div>
        <div class="wc-title">${day.title}</div>
        <div class="wc-badge">${phase.intensity}</div>
        ${!done && isNext ? `<button class="wc-start" onclick="App.goToNextWorkout()">Start</button>` : ''}
      </div>`;
    }).join("");
  },

  renderStats() {
    const total = state.completedWorkouts.length;
    const weeks = total > 0 ? Math.ceil(total / 2) : 0;
    // Determine current phase
    const nextIdx = this.getNextWorkoutIndex();
    const phase = nextIdx !== null ? PHASES[WORKOUT_SCHEDULE[nextIdx].phaseIndex].label : "Done";
    document.getElementById("stats-row").innerHTML = `
      <div class="stat-card"><div class="stat-val">${total}</div><div class="stat-lbl">Workouts done</div></div>
      <div class="stat-card"><div class="stat-val">${weeks}</div><div class="stat-lbl">Weeks active</div></div>
      <div class="stat-card"><div class="stat-val">${phase}</div><div class="stat-lbl">Current phase</div></div>
    `;
  },

  renderPhaseStrip() {
    document.getElementById("phase-strip").innerHTML = PHASES.map((p, i) => {
      const phaseWorkouts = WORKOUT_SCHEDULE.map((s, idx) => ({ ...s, idx })).filter(s => s.phaseIndex === i);
      const doneCt = phaseWorkouts.filter(s => state.completedWorkouts.includes(s.idx)).length;
      const pct = Math.round((doneCt / phaseWorkouts.length) * 100);
      return `<div class="ps-item">
        <div class="ps-label">${p.label} <span>${p.weeks}</span></div>
        <div class="ps-bar"><div class="ps-fill" style="width:${pct}%"></div></div>
        <div class="ps-pct">${pct}%</div>
      </div>`;
    }).join("");
  },

  getNextWorkoutIndex() {
    for (let i = 0; i < WORKOUT_SCHEDULE.length; i++) {
      if (!state.completedWorkouts.includes(i)) return i;
    }
    return null;
  },

  goToNextWorkout() {
    const idx = this.getNextWorkoutIndex();
    if (idx === null) return;
    this.startWorkout(idx);
  },

  // ── Plan ──────────────────────────────────────────────────────────────────
  renderPlan(phaseIdx = state.planPhaseTab || 0) {
    state.planPhaseTab = phaseIdx;
    saveState();

    const tabsEl = document.getElementById("plan-phase-tabs");
    if (tabsEl) {
      tabsEl.innerHTML = PHASES.map((p, i) =>
        `<button class="plan-tab ${i === phaseIdx ? 'active' : ''}" onclick="App.renderPlan(${i})">${p.label}</button>`
      ).join("");
    }

    const phase = PHASES[phaseIdx];
    const tipEl = document.getElementById("plan-tip");
    if (tipEl) tipEl.textContent = phase.tip;

    const daysEl = document.getElementById("plan-days");
    if (!daysEl) return;
    daysEl.innerHTML = phase.days.map(day => `
      <div class="plan-day-card">
        <div class="pdc-day">${day.day}</div>
        <div class="pdc-title">${day.title}</div>
        ${day.exercises.map(ex => {
          const e = EXERCISES[ex.key];
          return `<div class="pdc-ex" onclick="App.openExercise('${ex.key}')">
            <div>
              <div class="pdc-ex-name">${e.name}</div>
              <div class="pdc-ex-eq">${e.equipment}</div>
            </div>
            <div class="pdc-ex-sets">${ex.sets} × ${ex.reps}</div>
          </div>`;
        }).join("")}
      </div>
    `).join("");
  },

  // ── Exercise Detail ────────────────────────────────────────────────────────
  openExercise(key) {
    const e = EXERCISES[key];
    document.getElementById("ex-eyebrow").textContent = e.equipment;
    document.getElementById("ex-title").textContent = e.name;
    document.getElementById("ex-tags").innerHTML = e.muscles.map(m => `<span class="ex-tag">${m}</span>`).join("");
    document.getElementById("ex-desc").textContent = e.desc;
    const videoBtn = document.getElementById("ex-video-btn");
    videoBtn.href = e.url;
    this.showScreen("exercise");
  },

  closeExercise() {
    // Go back to wherever we were
    const previousScreen = activeSession ? "workout" : "plan";
    this.showScreen(previousScreen);
  },

  // ── Workout Session ────────────────────────────────────────────────────────
  startWorkout(scheduleIndex) {
    const sched = WORKOUT_SCHEDULE[scheduleIndex];
    const phase = PHASES[sched.phaseIndex];
    const dayData = phase.days[sched.dayIndex];
    activeSession = {
      scheduleIndex,
      phase,
      dayData,
      exerciseStates: dayData.exercises.map(ex => ({ setsDone: 0, totalSets: ex.sets, reps: ex.reps })),
      startTime: Date.now()
    };
    document.getElementById("workout-title").textContent = `${sched.day} · ${dayData.title}`;
    document.getElementById("workout-finish-btn").style.display = "none";
    this.renderWorkout();
    this.showScreen("workout");
  },

  renderWorkout() {
    if (!activeSession) return;
    const { phase, dayData, exerciseStates } = activeSession;
    const totalSets = exerciseStates.reduce((a, e) => a + e.totalSets, 0);
    const doneSets = exerciseStates.reduce((a, e) => a + e.setsDone, 0);
    const pct = totalSets > 0 ? (doneSets / totalSets) * 100 : 0;
    document.getElementById("workout-progress-fill").style.width = pct + "%";

    const allDone = exerciseStates.every(e => e.setsDone >= e.totalSets);
    document.getElementById("workout-finish-btn").style.display = allDone ? "" : "none";

    const container = document.getElementById("workout-scroll");
    container.innerHTML = dayData.exercises.map((ex, i) => {
      const e = EXERCISES[ex.key];
      const es = exerciseStates[i];
      const done = es.setsDone >= es.totalSets;
      return `<div class="workout-ex-card ${done ? 'done' : ''}">
        <div class="wex-header">
          <div>
            <div class="wex-name" onclick="App.openExercise('${ex.key}')">${e.name} <span class="wex-info">ℹ</span></div>
            <div class="wex-eq">${e.equipment}</div>
          </div>
          <div class="wex-sets-label">${es.setsDone}/${es.totalSets} sets · ${ex.reps} reps</div>
        </div>
        <div class="wex-set-btns">
          ${Array.from({length: es.totalSets}, (_, si) => {
            const isDone = si < es.setsDone;
            return `<button class="set-btn ${isDone ? 'done' : ''}" onclick="App.logSet(${i}, ${si})" ${isDone ? '' : (si === es.setsDone ? '' : 'disabled')}>
              ${isDone ? '✓' : `Set ${si+1}`}
            </button>`;
          }).join("")}
        </div>
        ${done ? '<div class="wex-done-banner">Exercise complete ✓</div>' : ''}
      </div>`;
    }).join("");
  },

  logSet(exerciseIndex, setIndex) {
    if (!activeSession) return;
    const es = activeSession.exerciseStates[exerciseIndex];
    if (setIndex === es.setsDone) {
      es.setsDone++;
      this.renderWorkout();
      // Haptic if available
      if (navigator.vibrate) navigator.vibrate(30);
      // Show rest timer toast
      if (es.setsDone < es.totalSets) {
        this.showRestToast(activeSession.phase.restSec);
      }
    }
  },

  showRestToast(seconds) {
    let remaining = seconds;
    const toast = document.getElementById("toast");
    toast.classList.add("visible");
    toast.textContent = `Rest: ${remaining}s`;
    const interval = setInterval(() => {
      remaining--;
      if (remaining <= 0) {
        clearInterval(interval);
        toast.textContent = "Go!";
        setTimeout(() => toast.classList.remove("visible"), 800);
        if (navigator.vibrate) navigator.vibrate([50, 50, 50]);
      } else {
        toast.textContent = `Rest: ${remaining}s`;
      }
    }, 1000);
  },

  finishWorkout() {
    if (!activeSession) return;
    const idx = activeSession.scheduleIndex;
    if (!state.completedWorkouts.includes(idx)) {
      state.completedWorkouts.push(idx);
      saveState();
    }
    activeSession = null;
    this.showToast("Workout complete! Great work.");
    this.showScreen("home");
  },

  exitWorkout() {
    this.confirm("Exit workout?", "Your progress won't be saved.", () => {
      activeSession = null;
      this.showScreen("home");
    });
  },

  // ── Progress ──────────────────────────────────────────────────────────────
  renderProgress() {
    const container = document.getElementById("progress-scroll");
    if (!container) return;
    const total = state.completedWorkouts.length;

    container.innerHTML = `
      <div class="prog-summary">
        <div class="stat-card big"><div class="stat-val">${total}</div><div class="stat-lbl">Workouts completed</div></div>
        <div class="stat-card big"><div class="stat-val">${20 - total}</div><div class="stat-lbl">Remaining</div></div>
      </div>
      <div class="prog-section-label">All workouts</div>
      <div class="prog-list">
        ${WORKOUT_SCHEDULE.map((s, i) => {
          const done = state.completedWorkouts.includes(i);
          const phase = PHASES[s.phaseIndex];
          const day = phase.days[s.dayIndex];
          const isNext = i === this.getNextWorkoutIndex();
          return `<div class="prog-item ${done ? 'done' : ''} ${isNext ? 'next' : ''}">
            <div class="pi-check">${done ? '✓' : (isNext ? '→' : '○')}</div>
            <div class="pi-info">
              <div class="pi-title">Week ${s.week} · ${s.day}</div>
              <div class="pi-sub">${day.title} · ${phase.label}</div>
            </div>
            ${isNext ? `<button class="pi-start" onclick="App.startWorkout(${i})">Start</button>` : ''}
          </div>`;
        }).join("")}
      </div>
    `;
  },

  // ── Helpers ───────────────────────────────────────────────────────────────
  showToast(msg, duration = 2500) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("visible");
    setTimeout(() => t.classList.remove("visible"), duration);
  },

  confirm(title, msg, onConfirm) {
    document.getElementById("confirm-title").textContent = title;
    document.getElementById("confirm-msg").textContent = msg;
    document.getElementById("confirm-overlay").classList.remove("hidden");
    document.getElementById("confirm-ok").onclick = () => {
      this.cancelConfirm();
      onConfirm();
    };
  },

  cancelConfirm() {
    document.getElementById("confirm-overlay").classList.add("hidden");
  },

  confirmReset() {
    this.confirm("Reset program?", "All your progress will be permanently deleted.", () => {
      localStorage.removeItem(STATE_KEY);
      state = loadState();
      this.showScreen("splash");
    });
  }
};

document.addEventListener("DOMContentLoaded", () => App.init());
