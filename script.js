/* =========================================================
   THE NORTH POLE MISSION - shared script
   - Edit the TASKS list below to rename any of the 16 missions.
   - Progress is saved in the visitor's browser (localStorage),
     so the Nice List bar stays the same on every page.
   ========================================================= */
(function () {
  const TASKS = [
    "Make your bed",
    "Say \"please\" and \"thank you\" all day",
    "Help set the table",
    "Share a toy with a friend or sibling",
    "Clean up your room",
    "Give someone a compliment",
    "Read a book",
    "Help with the dishes",
    "Draw a picture for someone you love",
    "Be kind to a pet",
    "Write a thank-you note",
    "Do a chore without being asked",
    "Try a new vegetable",
    "Help a neighbor or grandparent",
    "Make a card for Santa",
    "Wrap a gift for someone"
  ];

  const KEY = "northPoleMissionDone";
  const total = TASKS.length;

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (Array.isArray(saved) && saved.length === total) return saved.map(Boolean);
    } catch (e) {}
    return new Array(total).fill(false);
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {}
  }

  let done = load();
  const count = () => done.filter(Boolean).length;

  /* ---------- Nice List bar (injected on every page) ---------- */
  function injectBar() {
    const html =
      '<a class="nb-home" href="index.html">&#127968; Home</a>' +
      '<a class="nb-main" href="checklist.html" title="Go to the mission checklist">' +
        '<div class="nb-label"><span id="nbTitle">&#127877; Getting on Santa\'s Nice List</span>' +
        '<span id="nbCount"></span></div>' +
        '<div class="nb-track"><div class="nb-fill" id="nbFill"></div></div>' +
      '</a>' +
      '<span class="nb-pct" id="nbPct">0%</span>';

    let bar = document.getElementById("niceBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "niceBar";
      document.body.insertBefore(bar, document.body.firstChild);
    }
    bar.className = "nice-bar";
    bar.innerHTML = html;
  }

  function updateBar() {
    const c = count();
    const pct = Math.round((c / total) * 100);
    const bar = document.getElementById("niceBar");
    document.getElementById("nbFill").style.width = pct + "%";
    document.getElementById("nbPct").textContent = pct + "%";
    document.getElementById("nbCount").textContent = c + " / " + total + " missions";
    const full = c === total;
    bar.classList.toggle("complete", full);
    document.getElementById("nbTitle").innerHTML = full
      ? "&#127876; You made Santa's Nice List!"
      : "&#127877; Getting on Santa's Nice List";
    const banner = document.getElementById("niceBanner");
    if (banner) banner.hidden = !full;
  }

  /* ---------- Checklist page ---------- */
  function buildChecklist() {
    const list = document.getElementById("taskList");
    if (!list) return;

    TASKS.forEach(function (text, i) {
      const li = document.createElement("li");
      li.innerHTML =
        '<label class="task">' +
          '<input type="checkbox">' +
          '<span class="box">&#10003;</span>' +
          '<span class="num">Mission ' + (i + 1) + '</span>' +
          '<span class="txt"></span>' +
        '</label>';
      li.querySelector(".txt").textContent = text;
      const label = li.querySelector(".task");
      const box = li.querySelector("input");
      box.checked = done[i];
      label.classList.toggle("done", done[i]);
      box.addEventListener("change", function () {
        done[i] = box.checked;
        label.classList.toggle("done", box.checked);
        save();
        updateBar();
      });
      list.appendChild(li);
    });

    const reset = document.getElementById("resetBtn");
    if (reset) {
      reset.addEventListener("click", function () {
        if (!confirm("Start over and clear all 16 missions?")) return;
        done = new Array(total).fill(false);
        save();
        list.querySelectorAll("input").forEach(function (b) { b.checked = false; });
        list.querySelectorAll(".task").forEach(function (t) { t.classList.remove("done"); });
        updateBar();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    injectBar();
    buildChecklist();
    updateBar();
  });
})();
