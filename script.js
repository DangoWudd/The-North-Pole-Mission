/* =========================================================
   THE NORTH POLE MISSION - shared script
   - Edit the TASKS list below to rename any of the 16 missions.
   - Progress is saved in the visitor's browser (localStorage),
     so the Nice List bar stays the same on every page.
   ========================================================= */
(function () {
  // Each mission has a date and a title.
  // To release a "???" mission, replace it with the real date and title
  // and delete the  locked: true  part.
  const TASKS = [
    { date: "September 05", title: "Santa's Secret Helper" },
    { date: "September 12", title: "The Compliment Challenge" },
    { date: "September 19", title: "Operation Toy Rescue" },
    { date: "September 26", title: "The Gratitude Letter" },
    { date: "October 03",   title: "Elf Cleanup Crew" },
    { date: "October 10",   title: "The Kindness Mission" },
    { date: "October 17",   title: "Reindeer Reading Time" },
    { date: "October 24",   title: "Family Joy Challenge" },
    { date: "October 31",   title: "The North Pole Taste Test" },
    { date: "November 07",  title: "Santa's Christmas Prep" },
    { date: "November 14",  title: "The Reindeer Rescue Mission" },
    { date: "November 21",  title: "Santa's Little Chef" },
    { date: "November 28",  title: "The Holiday Cheer Challenge" },
    { date: "Coming soon",  title: "???", locked: true },
    { date: "Coming soon",  title: "???", locked: true },
    { date: "Coming soon",  title: "???", locked: true }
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

    TASKS.forEach(function (m, i) {
      const li = document.createElement("li");
      li.innerHTML =
        '<label class="task">' +
          '<input type="checkbox">' +
          '<span class="box">&#10003;</span>' +
          '<span class="num">Week ' + (i + 1) + '</span>' +
          '<span class="txt"><strong class="t"></strong><small class="d"></small></span>' +
        '</label>';
      li.querySelector(".t").textContent = m.title;
      li.querySelector(".d").textContent = m.date;
      const label = li.querySelector(".task");
      const box = li.querySelector("input");
      if (m.locked) {
        box.disabled = true;
        label.classList.add("locked");
        li.querySelector(".box").innerHTML = "&#128274;";
        done[i] = false;
      }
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
