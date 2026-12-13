/* GEC 104 Chapter 7 Reviewer: confidence intervals and sample size */
(function () {
  "use strict";

  /* ---------- small helpers ---------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const w = (t) => `<div class="work">${t}</div>`;
  const fin = (t) => `<p class="final">${t}</p>`;
  const h = (t) => `<h4>${t}</h4>`;
  const p = (t) => `<p>${t}</p>`;

  const store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
    }
  };

  /* ---------- theme ---------- */
  const root = document.documentElement;
  const themeBtn = $("#themeBtn");
  function currentTheme() {
    const saved = store.get("gec104_theme", null);
    if (saved) return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    themeBtn.textContent = t === "dark" ? "Light" : "Dark";
  }
  applyTheme(currentTheme());
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    store.set("gec104_theme", next);
    applyTheme(next);
  });

  /* ---------- navigation ---------- */
  const panels = $$("[data-panel]");
  const navLinks = $$("[data-nav]");
  const sidebar = $("#sidebar");
  const menuBtn = $("#menuBtn");

  function showPanel(id) {
    if (!panels.some((pn) => pn.id === id)) id = "basics";
    panels.forEach((pn) => pn.classList.toggle("is-visible", pn.id === id));
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + id));
    window.scrollTo(0, 0);
    document.title = "GEC 104 Reviewer: " + (($("#" + id + " h2") || {}).textContent || "");
  }
  function route() { showPanel(location.hash.replace("#", "") || "basics"); }
  window.addEventListener("hashchange", route);
  route();

  menuBtn.addEventListener("click", () => {
    const open = sidebar.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.forEach((a) => a.addEventListener("click", () => {
    sidebar.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }));

  /* ---------- generic tabs (lessons) ---------- */
  const lessonTabs = $$('#lessons [role="tab"]');
  lessonTabs.forEach((tab) => tab.addEventListener("click", () => {
    lessonTabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
  }));

  /* ---------- formula finder ---------- */
  const finderData = [
    {
      id: "z", label: "A mean, and the population standard deviation σ is given",
      title: "7.1 Mean, σ known (use Z)",
      formula: "x̄ ± z<sub>α/2</sub>(σ/√n)",
      clues: ["The problem says “population standard deviation”.", "You are given x̄, σ and n.", "Find z from the confidence level (95% → 1.96)."]
    },
    {
      id: "t", label: "A mean, and only the sample standard deviation s (or sample variance) is given",
      title: "7.2 Mean, σ unknown (use t)",
      formula: "x̄ ± t<sub>α/2</sub>(s/√n), &nbsp; df = n − 1",
      clues: ["σ is not given, only s.", "If you get a variance s², take the square root first to get s.", "Read t from the t-table using df and the confidence level."]
    },
    {
      id: "p", label: "A percentage, or a count of people with a trait (X out of n)",
      title: "7.3 Proportion (use Z)",
      formula: "p̂ ± z<sub>α/2</sub>√(p̂q̂ / n), &nbsp; p̂ = X/n, &nbsp; q̂ = 1 − p̂",
      clues: ["Look for yes/no, success/failure, “how many watched”, or a percentage.", "Check that np̂ ≥ 5 and nq̂ ≥ 5."]
    },
    {
      id: "v", label: "A variance or a standard deviation of the population",
      title: "7.4 Variance and standard deviation (use χ²)",
      formula: "(n−1)s² / χ²<sub>right</sub> &lt; σ² &lt; (n−1)s² / χ²<sub>left</sub>",
      clues: ["df = n − 1.", "The larger χ² value goes under the lower limit.", "For σ, take the square root of both variance limits."]
    },
    {
      id: "n", label: "How many should be sampled (minimum sample size)",
      title: "Sample size for a mean",
      formula: "n = (z<sub>α/2</sub>·σ / E)²",
      clues: ["You are given σ, the margin of error E, and the confidence level.", "Always round UP to the next whole number."]
    },
    {
      id: "crit", label: "Find a critical value such as zα/2, tα/2 or χ²",
      title: "Critical value lookup",
      formula: "α = 1 − C, &nbsp; α/2 = α ÷ 2, &nbsp; df = n − 1",
      clues: ["z: find the area 1 − α/2 in the standard normal table.", "t: use df and the two-tailed α in the t-table.", "χ²: read both tails (α/2 and 1 − α/2) using df."]
    }
  ];

  const finderOptions = $("#finderOptions");
  const finderResult = $("#finderResult");
  finderResult.innerHTML = '<p class="empty">Pick the option that matches your problem and the formula will appear here.</p>';

  finderData.forEach((item) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "opt";
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", "false");
    b.textContent = item.label;
    b.addEventListener("click", () => {
      $$(".opt", finderOptions).forEach((o) => o.setAttribute("aria-checked", String(o === b)));
      finderResult.innerHTML =
        `<h3>${item.title}</h3><div class="formula-box"><p class="formula">${item.formula}</p></div>` +
        `<ul>${item.clues.map((c) => `<li>${c}</li>`).join("")}</ul>`;
    });
    finderOptions.appendChild(b);
  });

  /* ---------- exam data ---------- */
  const exam = [
    {
      n: 1, title: "Find each zα/2 value",
      question: "Find zα/2 for (a) 99%, (b) 98%, (c) 95%, (d) 90%, and (e) 94% confidence intervals.",
      solution: () =>
        p("For a confidence level C, find α = 1 − C, then α/2. The area to the left of zα/2 is 1 − α/2. Look that area up in the standard normal table.") +
        h("(a) 99%") + w("α = 1 − 0.99 = 0.01\nα/2 = 0.01 ÷ 2 = 0.005\nArea to the left = 1 − 0.005 = 0.995") + fin("zα/2 ≈ 2.576") +
        h("(b) 98%") + w("α = 1 − 0.98 = 0.02\nα/2 = 0.02 ÷ 2 = 0.010\nArea to the left = 1 − 0.010 = 0.990") + fin("zα/2 ≈ 2.326") +
        h("(c) 95%") + w("α = 1 − 0.95 = 0.05\nα/2 = 0.05 ÷ 2 = 0.025\nArea to the left = 1 − 0.025 = 0.975") + fin("zα/2 ≈ 1.960") +
        h("(d) 90%") + w("α = 1 − 0.90 = 0.10\nα/2 = 0.10 ÷ 2 = 0.050\nArea to the left = 1 − 0.050 = 0.950") + fin("zα/2 ≈ 1.645") +
        h("(e) 94%") + w("α = 1 − 0.94 = 0.06\nα/2 = 0.06 ÷ 2 = 0.030\nArea to the left = 1 − 0.030 = 0.970") + fin("zα/2 ≈ 1.881")
    },
    {
      n: 2, title: "Video-game hours (σ known)",
      question: "In a study of 35 ninth-grade students, the mean number of hours per week playing video games was 16.6. The population standard deviation was 2.8. (a) Find the best point estimate of the mean. (b) Find the 95% confidence interval. (c) Find the 99% confidence interval. (d) Which is larger? Explain.",
      solution: () =>
        p("Given: n = 35, x̄ = 16.6 hours, σ = 2.8 hours. Use a z-interval because σ is given.") +
        h("(a) Point estimate") + p("The best point estimate of μ is x̄.") + fin("16.6 hours per week") +
        h("(b) 95% confidence interval") +
        w("CI = x̄ ± zα/2 × (σ/√n)\n= 16.6 ± 1.96 × (2.8/√35)\n√35 = 5.9161\n2.8 ÷ 5.9161 = 0.4733\n1.96 × 0.4733 = 0.9277\nLower = 16.6 − 0.9277 = 15.6723\nUpper = 16.6 + 0.9277 = 17.5277") +
        fin("95% CI ≈ (15.67, 17.53) hours per week") +
        h("(c) 99% confidence interval") +
        w("CI = 16.6 ± 2.576 × (2.8/√35)\n= 16.6 ± 2.576 × 0.4733\nE = 2.576 × 0.4733 = 1.2192\nLower = 16.6 − 1.2192 = 15.3808\nUpper = 16.6 + 1.2192 = 17.8192") +
        fin("99% CI ≈ (15.38, 17.82) hours per week") +
        h("(d) Which is larger?") + p("The 99% interval is wider. A higher confidence level needs a larger critical z-value (2.576 &gt; 1.96), which increases the margin of error.")
    },
    {
      n: 3, title: "Mean number of farms per province",
      question: "A random sample of the number of farms (in thousands) in various provinces is: 47, 95, 54, 33, 64, 4, 8, 57, 9, 80, 8, 90, 3, 49, 4, 44, 79, 80, 48, 16, 68, 7, 15, 21, 52, 6, 78, 109, 40, 50, 29. Estimate the mean number of farms per province with 90% confidence. Assume σ = 31.",
      solution: () =>
        p("Given: n = 31, σ = 31 thousand, 90% confidence so z = 1.645. The data sum to 1,347.") +
        w("x̄ = 1,347 ÷ 31 = 43.4516\nCI = x̄ ± z × (σ/√n)\n= 43.4516 ± 1.645 × (31/√31)\n√31 = 5.5678\n31 ÷ 5.5678 = 5.5678\nE = 1.645 × 5.5678 = 9.1582\nLower = 43.4516 − 9.1582 = 34.2934\nUpper = 43.4516 + 9.1582 = 52.6098") +
        fin("90% CI ≈ (34.29, 52.61) thousand farms per province")
    },
    {
      n: 4, title: "Required sample size",
      question: "A random sample of convenience-store shoppers is selected to estimate spending. The population standard deviation is $6.43. How large a sample is needed for 99% confidence if the true mean should differ from the sample mean by no more than $1.50?",
      solution: () =>
        p("Given: σ = 6.43, E = 1.50, 99% confidence so z = 2.576. Formula for sample size:") +
        w("n = (z × σ / E)²\n= (2.576 × 6.43 / 1.50)²\n2.576 × 6.43 = 16.5637\n16.5637 ÷ 1.50 = 11.0425\n11.0425² ≈ 121.94") +
        p("Always round a required sample size <strong>up</strong> so the desired margin of error is not exceeded.") +
        fin("n = 122 shoppers")
    },
    {
      n: 5, title: "Find each tα/2 value",
      question: "Find tα/2 for: (a) 99% confidence, n = 18; (b) 95%, n = 23; (c) 98%, n = 15; (d) 90%, n = 10; (e) 95%, n = 20.",
      solution: () =>
        p("Use df = n − 1, then find the confidence level and df in the t-table.") +
        h("(a)") + w("df = 18 − 1 = 17\n99% confidence: α = 0.01, α/2 = 0.005") + fin("tα/2 ≈ 2.898") +
        h("(b)") + w("df = 23 − 1 = 22\n95% confidence: α = 0.05, α/2 = 0.025") + fin("tα/2 ≈ 2.074") +
        h("(c)") + w("df = 15 − 1 = 14\n98% confidence: α = 0.02, α/2 = 0.01") + fin("tα/2 ≈ 2.624") +
        h("(d)") + w("df = 10 − 1 = 9\n90% confidence: α = 0.10, α/2 = 0.05") + fin("tα/2 ≈ 1.833") +
        h("(e)") + w("df = 20 − 1 = 19\n95% confidence: α = 0.05, α/2 = 0.025") + fin("tα/2 ≈ 2.093")
    },
    {
      n: 6, title: "Students per teacher",
      question: "The national average number of students per teacher is 15.9. A sample of 12 school districts had a mean of 19.2 and a variance of 4.41. Assume a normal distribution. (a) Estimate the true mean with 95% confidence. (b) Compare with the national average.",
      solution: () =>
        p("Given: n = 12, x̄ = 19.2, s² = 4.41, 95% confidence. σ is not given, so use the t-interval. Convert the variance first.") +
        w("s = √4.41 = 2.1\ndf = 12 − 1 = 11\nt = 2.201\nCI = x̄ ± t × (s/√n)\n= 19.2 ± 2.201 × (2.1/√12)\n√12 = 3.4641\n2.1 ÷ 3.4641 = 0.6062\nE = 2.201 × 0.6062 = 1.3342\nLower = 19.2 − 1.3342 = 17.8658\nUpper = 19.2 + 1.3342 = 20.5342") +
        fin("(a) 95% CI ≈ (17.87, 20.53) students per teacher") +
        h("(b) Comparison") + p("The national average of 15.9 is below the entire interval. This sample suggests the area has a higher mean number of students per teacher than the national average.")
    },
    {
      n: 7, title: "Unhealthy air-quality days",
      question: "The number of unhealthy days based on AQI for a random sample of cities is 61, 12, 6, 40, 27, 38, 93, 5, 13, 40. Construct a 98% confidence interval based on the data.",
      solution: () =>
        p("n = 10 and σ is not given, so use a t-interval.") +
        w("x̄ = (61 + 12 + 6 + 40 + 27 + 38 + 93 + 5 + 13 + 40) ÷ 10 = 335 ÷ 10 = 33.5\ns ≈ 27.6777 (from the data)\ndf = 10 − 1 = 9\nt (98%, df = 9) = 2.8214\nCI = 33.5 ± 2.8214 × (27.6777/√10)\n√10 = 3.1623\n27.6777 ÷ 3.1623 = 8.7525\nE = 2.8214 × 8.7525 = 24.6945\nLower = 33.5 − 24.6945 = 8.8055\nUpper = 33.5 + 24.6945 = 58.1945") +
        fin("98% CI ≈ (8.81, 58.19) unhealthy days")
    },
    {
      n: 8, title: "Find p̂ and q̂",
      question: "In each case, find p̂ and q̂: (a) n = 80, X = 40; (b) n = 200, X = 90; (c) n = 130, X = 60; (d) n = 60, X = 35; (e) n = 95, X = 43.",
      solution: () =>
        w("p̂ = X ÷ n          q̂ = 1 − p̂") +
        h("(a)") + w("p̂ = 40 ÷ 80 = 0.5000\nq̂ = 1 − 0.5000 = 0.5000") +
        h("(b)") + w("p̂ = 90 ÷ 200 = 0.4500\nq̂ = 1 − 0.4500 = 0.5500") +
        h("(c)") + w("p̂ = 60 ÷ 130 = 0.4615\nq̂ = 1 − 0.4615 = 0.5385") +
        h("(d)") + w("p̂ = 35 ÷ 60 = 0.5833\nq̂ = 1 − 0.5833 = 0.4167") +
        h("(e)") + w("p̂ = 43 ÷ 95 = 0.4526\nq̂ = 1 − 0.4526 = 0.5474") +
        fin("(a) 0.5000, 0.5000 · (b) 0.4500, 0.5500 · (c) 0.4615, 0.5385 · (d) 0.5833, 0.4167 · (e) 0.4526, 0.5474")
    },
    {
      n: 9, title: "Educational television viewers",
      question: "In a sample of 200 people, 154 said that they watched educational television. (a) Find the 90% confidence interval of the true proportion. (b) Should the television company use the 90% confidence interval to publicize the proportion of viewers?",
      solution: () =>
        p("Given: n = 200, X = 154, 90% confidence so z = 1.645.") +
        w("p̂ = 154 ÷ 200 = 0.77\nq̂ = 1 − 0.77 = 0.23\nCI = p̂ ± z × √(p̂q̂ / n)\n= 0.77 ± 1.645 × √((0.77 × 0.23) / 200)\n0.77 × 0.23 = 0.1771\n0.1771 ÷ 200 = 0.0008855\n√0.0008855 = 0.0298\nE = 1.645 × 0.0298 = 0.0489\nLower = 0.77 − 0.0489 = 0.7211\nUpper = 0.77 + 0.0489 = 0.8189") +
        fin("(a) 90% CI ≈ (0.7211, 0.8189), or 72.11% to 81.89%") +
        h("(b) Interpretation") + p("It can publicize the estimate if it clearly states the interval and the confidence level. It should not present 77% as an exact population value, because the interval shows the sampling uncertainty.")
    },
    {
      n: 10, title: "Chi-square critical values",
      question: "Using Table G, find χ²left and χ²right for: (a) α = 0.05, n = 12; (b) α = 0.10, n = 20; (c) α = 0.05, n = 27; (d) α = 0.01, n = 6; (e) α = 0.10, n = 41.",
      solution: () =>
        p("For each row, find df = n − 1 and α/2, then read both tails from the chi-square table. Follow the tail-area headings of your own table and do not swap the larger and smaller values.") +
        h("(a)") + w("df = 12 − 1 = 11\nα/2 = 0.05 ÷ 2 = 0.025") + fin("χ²left ≈ 3.816; χ²right ≈ 21.920") +
        h("(b)") + w("df = 20 − 1 = 19\nα/2 = 0.10 ÷ 2 = 0.050") + fin("χ²left ≈ 10.117; χ²right ≈ 30.144") +
        h("(c)") + w("df = 27 − 1 = 26\nα/2 = 0.05 ÷ 2 = 0.025") + fin("χ²left ≈ 13.844; χ²right ≈ 41.923") +
        h("(d)") + w("df = 6 − 1 = 5\nα/2 = 0.01 ÷ 2 = 0.005") + fin("χ²left ≈ 0.412; χ²right ≈ 16.750") +
        h("(e)") + w("df = 41 − 1 = 40\nα/2 = 0.10 ÷ 2 = 0.050") + fin("χ²left ≈ 26.509; χ²right ≈ 55.758")
    },
    {
      n: 11, title: "Variance and SD: homeless people",
      question: "A researcher wants the confidence interval of the population variance and standard deviation for the number of homeless people in a large city. A sample of 25 cities had a standard deviation of 462. Find the 95% confidence interval.",
      solution: () =>
        p("Given: n = 25, s = 462, df = 24, α = 0.05. From the table at df = 24: χ²left = 12.401 and χ²right = 39.364.") +
        w("s² = 462² = 213,444\n(n − 1) × s² = 24 × 213,444 = 5,122,656\nLower variance = 5,122,656 ÷ 39.364 = 130,135.30\nUpper variance = 5,122,656 ÷ 12.401 = 413,079.10") +
        fin("Variance: (130,135.30, 413,079.10)") +
        p("Take the square root of both endpoints for the standard deviation.") +
        w("Lower SD = √130,135.30 = 360.74\nUpper SD = √413,079.10 = 642.71") +
        fin("Standard deviation: (360.74, 642.71) people")
    },
    {
      n: 12, title: "Variance and SD: stock prices",
      question: "A random sample of stock prices per share (pesos) is 26.69, 13.88, 28.37, 12.00, 75.37, 7.50, 47.50, 43.00, 3.81, 53.81, 13.62, 45.12, 6.94, 28.25, 28.00, 60.50, 40.25, 10.87, 46.12, 14.75. Find the 90% confidence interval for the variance and standard deviation. Assume the variable is normally distributed.",
      solution: () =>
        p("Given: n = 20, df = 19, 90% confidence so α = 0.10.") +
        w("Σx = 606.35\nx̄ = 606.35 ÷ 20 = 30.3175\nΣ(x − x̄)² ≈ 7,817.65\ns² = 7,817.65 ÷ 19 = 411.4553\nχ²left = 10.117, χ²right = 30.144 (the solution uses 30.1435)") +
        w("Lower variance = (19 × 411.4553) ÷ 30.1435\n= 7,817.65 ÷ 30.1435 = 259.35\nUpper variance = (19 × 411.4553) ÷ 10.1170\n= 7,817.65 ÷ 10.1170 = 772.72") +
        fin("Variance: (259.35, 772.72) pesos²") +
        w("Lower SD = √259.35 = 16.10\nUpper SD = √772.72 = 27.80") +
        fin("Standard deviation: (16.10, 27.80) pesos")
    }
  ];

  /* ---------- exam rendering ---------- */
  const examList = $("#examList");
  const hideToggle = $("#hideSolutions");
  let reviewed = new Set(store.get("gec104_reviewed", []));

  function updateProgress() {
    $("#progressText").textContent = reviewed.size + " / " + exam.length;
    $("#progressFill").style.width = (reviewed.size / exam.length) * 100 + "%";
    $$(".q", examList).forEach((el) => el.classList.toggle("is-done", reviewed.has(Number(el.dataset.n))));
  }

  exam.forEach((item) => {
    const el = document.createElement("div");
    el.className = "q";
    el.dataset.n = item.n;
    const bodyId = "qbody" + item.n;
    el.innerHTML =
      `<button class="q-head" aria-expanded="false" aria-controls="${bodyId}">` +
      `<span class="q-num">${item.n}</span><span class="q-title">${item.title}</span>` +
      `<span class="q-badge">Reviewed</span><span class="q-chevron" aria-hidden="true">&#9656;</span></button>` +
      `<div class="q-body" id="${bodyId}">` +
      `<div class="q-label">Question</div><div class="q-question"><p>${item.question}</p></div>` +
      `<div class="q-label">Solution</div>` +
      `<div class="solution">${item.solution()}</div>` +
      `<div class="reveal-row"><button class="btn primary" type="button">Show solution</button></div>` +
      `<div class="q-foot"><label class="check"><input type="checkbox" class="done-box"> Mark as reviewed</label></div>` +
      `</div>`;

    const head = $(".q-head", el);
    head.addEventListener("click", () => {
      const open = el.classList.toggle("is-open");
      head.setAttribute("aria-expanded", String(open));
    });

    const sol = $(".solution", el);
    const revealRow = $(".reveal-row", el);
    $("button", revealRow).addEventListener("click", () => {
      sol.classList.add("is-shown");
      revealRow.classList.add("is-used");
    });

    const box = $(".done-box", el);
    box.checked = reviewed.has(item.n);
    box.addEventListener("change", () => {
      if (box.checked) reviewed.add(item.n); else reviewed.delete(item.n);
      store.set("gec104_reviewed", Array.from(reviewed));
      updateProgress();
    });

    examList.appendChild(el);
  });
  updateProgress();

  function setPractice(on) {
    examList.classList.toggle("practice", on);
    $$(".solution", examList).forEach((s) => s.classList.remove("is-shown"));
    $$(".reveal-row", examList).forEach((r) => r.classList.remove("is-used"));
  }
  hideToggle.addEventListener("change", () => setPractice(hideToggle.checked));

  function setAllOpen(open) {
    $$(".q", examList).forEach((el) => {
      el.classList.toggle("is-open", open);
      $(".q-head", el).setAttribute("aria-expanded", String(open));
    });
  }
  $("#expandAll").addEventListener("click", () => setAllOpen(true));
  $("#collapseAll").addEventListener("click", () => setAllOpen(false));

  $("#resetProgress").addEventListener("click", () => {
    reviewed = new Set();
    store.set("gec104_reviewed", []);
    $$(".done-box", examList).forEach((b) => { b.checked = false; });
    updateProgress();
  });

  /* ---------- identify and solve ---------- */
  const pqTypes = [
    { id: "z", label: "Mean, σ known (Z)" },
    { id: "t", label: "Mean, σ unknown (t)" },
    { id: "p", label: "Proportion (Z)" },
    { id: "v", label: "Variance or SD (χ²)" },
    { id: "n", label: "Sample size" },
    { id: "crit", label: "Critical value lookup" }
  ];

  const pqData = [
    {
      type: "z",
      q: "A sample of 40 jeepney drivers earned an average of ₱850 per day. The population standard deviation is ₱120. Find the 95% confidence interval for the true mean daily earnings.",
      hint: "Look at which standard deviation is given: the population's or the sample's?",
      clue: "It asks for a mean, and the <strong>population</strong> standard deviation σ is given.",
      formula: "x̄ ± z<sub>α/2</sub>(σ/√n)",
      steps: "Given: x̄ = 850, σ = 120, n = 40, z = 1.96\n√40 = 6.3246\nσ/√n = 120 ÷ 6.3246 = 18.9737\nE = 1.96 × 18.9737 = 37.1884\nLower = 850 − 37.1884 = 812.8116\nUpper = 850 + 37.1884 = 887.1884",
      final: "95% CI ≈ (₱812.81, ₱887.19)",
      summary: "σ given means Z. Find E, then subtract and add."
    },
    {
      type: "t",
      q: "Fifteen students reported their weekly study time. The mean was 12.4 hours and the sample standard deviation was 3.1 hours. Find the 95% confidence interval for the true mean.",
      hint: "The question asks for a mean. What does it tell you about the standard deviation?",
      clue: "It asks for a mean, but only the <strong>sample</strong> standard deviation s is given.",
      formula: "x̄ ± t<sub>α/2</sub>(s/√n), &nbsp; df = n − 1",
      steps: "Given: x̄ = 12.4, s = 3.1, n = 15\ndf = 15 − 1 = 14\nt (95%, df = 14) = 2.145\n√15 = 3.8730\ns/√n = 3.1 ÷ 3.8730 = 0.8004\nE = 2.145 × 0.8004 = 1.7169\nLower = 12.4 − 1.7169 = 10.6831\nUpper = 12.4 + 1.7169 = 14.1169",
      final: "95% CI ≈ (10.68, 14.12) hours",
      summary: "Only s given means t. Always find df = n − 1 first."
    },
    {
      type: "p",
      q: "In a survey of 400 residents, 248 support building a new bridge. Find the 95% confidence interval for the true proportion who support it.",
      hint: "Is the question about an average, or about how many out of the total?",
      clue: "It counts how many <strong>out of the total</strong> have a trait (248 of 400).",
      formula: "p̂ ± z<sub>α/2</sub>√(p̂q̂ / n), &nbsp; p̂ = X/n, &nbsp; q̂ = 1 − p̂",
      steps: "Given: X = 248, n = 400, z = 1.96\np̂ = 248 ÷ 400 = 0.62\nq̂ = 1 − 0.62 = 0.38\nCheck: np̂ = 248 and nq̂ = 152, both at least 5\np̂q̂ = 0.62 × 0.38 = 0.2356\n0.2356 ÷ 400 = 0.000589\n√0.000589 = 0.02427\nE = 1.96 × 0.02427 = 0.04757\nLower = 0.62 − 0.04757 = 0.5724\nUpper = 0.62 + 0.04757 = 0.6676",
      final: "95% CI ≈ (0.5724, 0.6676), or 57.24% to 66.76%",
      summary: "X out of n means proportion. Find p̂ and q̂ before anything else."
    },
    {
      type: "v",
      q: "A sample of 10 batteries had a standard deviation of 2.4 hours of life. Find the 95% confidence interval for the population variance and standard deviation. Assume the data are normally distributed.",
      hint: "What quantity are we estimating: a mean, a proportion, or something about the spread?",
      clue: "It asks for the <strong>variance and standard deviation</strong> of the population.",
      formula: "(n−1)s² / χ²<sub>right</sub> &lt; σ² &lt; (n−1)s² / χ²<sub>left</sub>",
      steps: "Given: n = 10, s = 2.4, df = 9\nχ² right = 19.023 and χ² left = 2.700 (df = 9)\ns² = 2.4 × 2.4 = 5.76\n(n − 1)s² = 9 × 5.76 = 51.84\nLower variance = 51.84 ÷ 19.023 = 2.7251\nUpper variance = 51.84 ÷ 2.700 = 19.2000\nLower SD = √2.7251 = 1.65\nUpper SD = √19.2000 = 4.38",
      final: "Variance ≈ (2.73, 19.20) hours². Standard deviation ≈ (1.65, 4.38) hours.",
      summary: "Variance or SD means χ². The larger χ² goes under the lower limit."
    },
    {
      type: "n",
      q: "A researcher wants to estimate the mean waiting time at a clinic. The population standard deviation is 15 minutes. How many patients must be sampled for 99% confidence with a margin of error of 3 minutes?",
      hint: "Is the question asking for an interval, or for a number of people to sample?",
      clue: "It asks <strong>how many</strong> must be sampled, and gives σ and the margin of error E.",
      formula: "n = (z<sub>α/2</sub>·σ / E)²",
      steps: "Given: σ = 15, E = 3, z = 2.576\nz × σ = 2.576 × 15 = 38.64\n38.64 ÷ 3 = 12.88\n12.88² = 165.89\nRound UP to the next whole number.",
      final: "n = 166 patients",
      summary: "“How many?” means sample size. Always round up."
    },
    {
      type: "crit",
      q: "Find tα/2 for a 98% confidence interval with a sample of n = 25.",
      hint: "No data to build an interval from. What is the question asking you to find?",
      clue: "It only asks for a <strong>critical value</strong> from a table. No interval is built.",
      formula: "df = n − 1, &nbsp; α = 1 − C, &nbsp; α/2 = α ÷ 2",
      steps: "df = 25 − 1 = 24\n98% confidence: α = 1 − 0.98 = 0.02\nα/2 = 0.02 ÷ 2 = 0.01\nRead the t-table at df = 24 and α/2 = 0.01.",
      final: "tα/2 ≈ 2.492",
      summary: "Find df and α/2, then read the table. No other math is needed."
    },
    {
      type: "z",
      q: "A population has a variance of 64. A sample of 36 has a mean of 72. Find the 90% confidence interval for the population mean.",
      hint: "Is the variance from the population or from a sample? A variance can be turned into a standard deviation.",
      clue: "The <strong>population</strong> variance is given, so σ = √64 = 8 is known.",
      formula: "x̄ ± z<sub>α/2</sub>(σ/√n)",
      steps: "σ = √64 = 8, n = 36, x̄ = 72, z (90%) = 1.645\nσ/√n = 8 ÷ √36 = 8 ÷ 6 = 1.3333\nE = 1.645 × 1.3333 = 2.1933\nLower = 72 − 2.1933 = 69.8067\nUpper = 72 + 2.1933 = 74.1933",
      final: "90% CI ≈ (69.81, 74.19)",
      summary: "A population variance still gives you σ. Take the square root, then use Z."
    },
    {
      type: "p",
      q: "Of 90 voters surveyed, 63 prefer Candidate A. Find p̂ and q̂.",
      hint: "Look at the symbols the question asks you to find.",
      clue: "p̂ and q̂ are the <strong>sample proportion</strong> and its complement.",
      formula: "p̂ = X / n, &nbsp;&nbsp; q̂ = 1 − p̂",
      steps: "X = 63, n = 90\np̂ = 63 ÷ 90 = 0.70\nq̂ = 1 − 0.70 = 0.30",
      final: "p̂ = 0.70 and q̂ = 0.30",
      summary: "p̂ is the share with the trait. q̂ is the share without it."
    },
    {
      type: "t",
      q: "A sample of 20 laptops had a mean battery life of 45.2 hours and a <strong>sample variance</strong> of 36. Find the 95% confidence interval for the mean battery life.",
      hint: "Notice the word “sample” next to variance. What does that tell you about σ?",
      clue: "It asks for a mean, and only a <strong>sample</strong> variance is given, so σ is unknown.",
      formula: "x̄ ± t<sub>α/2</sub>(s/√n), &nbsp; s = √(sample variance)",
      steps: "s = √36 = 6, n = 20, df = 20 − 1 = 19, t = 2.093\n√20 = 4.4721\ns/√n = 6 ÷ 4.4721 = 1.3416\nE = 2.093 × 1.3416 = 2.8081\nLower = 45.2 − 2.8081 = 42.3919\nUpper = 45.2 + 2.8081 = 48.0081",
      final: "95% CI ≈ (42.39, 48.01) hours",
      summary: "A sample variance means t. Take its square root to get s first."
    },
    {
      type: "v",
      q: "A sample of 25 exam scores has a standard deviation of 3.5. Find the 90% confidence interval for the population standard deviation. Assume the scores are normally distributed.",
      hint: "The question asks about the spread of the population, not its center.",
      clue: "It asks for the population <strong>standard deviation</strong>.",
      formula: "√[(n−1)s² / χ²<sub>right</sub>] &lt; σ &lt; √[(n−1)s² / χ²<sub>left</sub>]",
      steps: "n = 25, df = 24, α = 0.10\nχ² right = 36.415 and χ² left = 13.848\ns² = 3.5² = 12.25\n(n − 1)s² = 24 × 12.25 = 294\nLower variance = 294 ÷ 36.415 = 8.074\nUpper variance = 294 ÷ 13.848 = 21.231\nLower SD = √8.074 = 2.84\nUpper SD = √21.231 = 4.61",
      final: "90% CI for σ ≈ (2.84, 4.61)",
      summary: "For SD, find the variance interval first, then take the square root of both limits."
    },
    {
      type: "n",
      q: "How many measurements are needed to estimate a mean to within 0.5 units with 95% confidence if the population standard deviation is 4.5?",
      hint: "Is the answer an interval, or a count of measurements?",
      clue: "It asks <strong>how many</strong> measurements are needed, with σ and E given.",
      formula: "n = (z<sub>α/2</sub>·σ / E)²",
      steps: "Given: σ = 4.5, E = 0.5, z = 1.96\nz × σ = 1.96 × 4.5 = 8.82\n8.82 ÷ 0.5 = 17.64\n17.64² = 311.17\nRound UP.",
      final: "n = 312 measurements",
      summary: "Even 311.01 rounds up to 312. Never round a sample size down."
    },
    {
      type: "p",
      q: "In a sample of 50 items, 3 were defective. A student wants a 95% confidence interval for the proportion defective using p̂ ± z√(p̂q̂/n). Is that formula appropriate?",
      hint: "Which type of interval is the student already using?",
      clue: "It is about the <strong>proportion</strong> defective (3 out of 50), so check the proportion conditions.",
      formula: "Condition: np̂ ≥ 5 &nbsp; and &nbsp; nq̂ ≥ 5",
      steps: "X = 3, n = 50\np̂ = 3 ÷ 50 = 0.06\nq̂ = 1 − 0.06 = 0.94\nnp̂ = 50 × 0.06 = 3\nnq̂ = 50 × 0.94 = 47\nnp̂ = 3 is less than 5, so the condition fails.",
      final: "No. The formula is not appropriate because np̂ = 3 is less than 5.",
      summary: "Before any proportion interval, check np̂ ≥ 5 and nq̂ ≥ 5."
    }
  ];

  const pqList = $("#pqList");
  const pqScore = $("#pqScore");
  let pqFirstTry = new Set();

  function renderPractice() {
    pqList.innerHTML = "";
    pqFirstTry = new Set();
    pqScore.textContent = "Identified on the first try: 0 / " + pqData.length;
    pqData.forEach((item, i) => {
      const card = document.createElement("div");
      card.className = "pq";
      const typeLabel = pqTypes.find((t) => t.id === item.type).label;
      card.innerHTML =
        `<p class="pq-q"><span class="pq-num">${i + 1}</span>${item.q}</p>` +
        `<div class="pq-step">Step 1. What kind of question is this?</div>` +
        `<div class="pq-types" role="group" aria-label="Question ${i + 1} type"></div>` +
        `<p class="pq-msg" aria-live="polite"></p>` +
        `<div class="pq-reveal" hidden>` +
        `<div class="pq-step">Step 2. Why it is this type</div><p>${item.clue}</p>` +
        `<div class="pq-step">Step 3. The formula</div><div class="formula-box"><p class="formula">${item.formula}</p></div>` +
        `<button class="btn" type="button">Show solution</button>` +
        `<div class="pq-solution" hidden>` +
        `<div class="pq-step">Step 4. Solve</div><div class="work"></div>` +
        `<p class="final"></p>` +
        `<div class="summary"><strong>In short:</strong> <span></span></div>` +
        `</div></div>`;
      const typesBox = $(".pq-types", card);
      const msg = $(".pq-msg", card);
      const reveal = $(".pq-reveal", card);
      const solveBtn = $("button", reveal);
      const sol = $(".pq-solution", card);
      $(".work", sol).textContent = item.steps;
      $(".final", sol).textContent = item.final;
      $(".summary span", sol).textContent = item.summary;
      let wrongTries = 0;

      pqTypes.forEach((t) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "pq-type"; b.textContent = t.label;
        b.addEventListener("click", () => {
          if (t.id === item.type) {
            b.classList.add("is-right");
            $$(".pq-type", typesBox).forEach((o) => { o.disabled = true; });
            msg.className = "pq-msg good";
            msg.textContent = wrongTries === 0 ? "Correct. It is a " + typeLabel.toLowerCase() + " question." : "Right: " + typeLabel + ".";
            if (wrongTries === 0) pqFirstTry.add(i);
            pqScore.textContent = "Identified on the first try: " + pqFirstTry.size + " / " + pqData.length;
            reveal.hidden = false;
          } else {
            wrongTries++;
            b.classList.add("is-wrong"); b.disabled = true;
            msg.className = "pq-msg bad";
            msg.textContent = "Not this one. Hint: " + item.hint;
          }
        });
        typesBox.appendChild(b);
      });
      solveBtn.addEventListener("click", () => {
        sol.hidden = !sol.hidden;
        solveBtn.textContent = sol.hidden ? "Show solution" : "Hide solution";
      });
      pqList.appendChild(card);
    });
  }
  $("#pqReset").addEventListener("click", renderPractice);
  renderPractice();

  /* ---------- algebra practice ---------- */
  const algData = [
    { q: "Evaluate 54 + 1.96 × (6 ÷ √50).", ans: 55.663, tol: 0.01, sol: "√50 = 7.0711, then 6 ÷ 7.0711 = 0.8485, then 1.96 × 0.8485 = 1.6631, then 54 + 1.6631 = 55.663." },
    { q: "Evaluate 54 − 1.96 × (6 ÷ √50).", ans: 52.337, tol: 0.01, sol: "Same margin of error, 1.6631. Then 54 − 1.6631 = 52.337." },
    { q: "Solve 4x − 9 = 15 for x.", ans: 6, tol: 0.001, sol: "Add 9 to both sides: 4x = 24. Divide both sides by 4: x = 6." },
    { q: "A sample size calculation gives n = (1.96 × 10 ÷ 2)² = 96.04. What sample size do you report?", ans: 97, tol: 0, sol: "Sample sizes are always rounded up, so 96.04 becomes 97." },
    { q: "A confidence interval is (15.67, 17.53). Find the center x̄.", ans: 16.6, tol: 0.005, sol: "x̄ = (15.67 + 17.53) ÷ 2 = 33.20 ÷ 2 = 16.60." },
    { q: "For the same interval (15.67, 17.53), find the margin of error E.", ans: 0.93, tol: 0.005, sol: "E = (17.53 − 15.67) ÷ 2 = 1.86 ÷ 2 = 0.93." },
    { q: "p̂ = X ÷ n. If p̂ = 0.36 and n = 150, find X.", ans: 54, tol: 0.001, sol: "Multiply both sides by n: X = p̂ × n = 0.36 × 150 = 54." },
    { q: "For a 94% confidence level, find α/2.", ans: 0.03, tol: 0.0001, sol: "α = 1 − 0.94 = 0.06, then α/2 = 0.06 ÷ 2 = 0.03." },
    { q: "A problem gives a sample variance of 4.41. Find the sample standard deviation s.", ans: 2.1, tol: 0.001, sol: "s = √4.41 = 2.1, because 2.1 × 2.1 = 4.41." },
    { q: "E = zσ/√n. If E = 0.9276, z = 1.96, and n = 35, solve for σ.", ans: 2.8, tol: 0.01, sol: "σ = E√n ÷ z = 0.9276 × 5.9161 ÷ 1.96 = 5.4878 ÷ 1.96 = 2.80." },
    { q: "Find (n − 1)s² when n = 20 and s = 1.6.", ans: 48.64, tol: 0.01, sol: "s² = 1.6 × 1.6 = 2.56, and 19 × 2.56 = 48.64." },
    { q: "Compute √(0.77 × 0.23 ÷ 200).", ans: 0.0298, tol: 0.0002, sol: "0.77 × 0.23 = 0.1771, then 0.1771 ÷ 200 = 0.0008855, then √0.0008855 = 0.0298." }
  ];

  const algebraBox = $("#algebraBox");
  const algScore = $("#algScore");
  let algCorrect = new Set();

  function updateAlgScore() { algScore.textContent = "Score: " + algCorrect.size + " / " + algData.length; }

  function renderAlgebra() {
    algebraBox.innerHTML = "";
    algCorrect = new Set();
    updateAlgScore();
    algData.forEach((item, i) => {
      const box = document.createElement("div");
      box.className = "alg";
      const id = "alg" + i;
      box.innerHTML =
        `<p class="alg-q">${i + 1}. ${item.q}</p>` +
        `<div class="alg-row"><label class="sr-only" for="${id}" style="position:absolute;left:-9999px">Answer ${i + 1}</label>` +
        `<input id="${id}" type="text" inputmode="decimal" autocomplete="off" placeholder="Your answer">` +
        `<button class="btn primary" type="button">Check</button>` +
        `<button class="btn" type="button">Show solution</button></div>` +
        `<p class="alg-msg" aria-live="polite"></p>` +
        `<div class="alg-sol" hidden><div class="work"></div></div>`;
      const input = $("input", box);
      const [checkBtn, solBtn] = $$("button", box);
      const msg = $(".alg-msg", box);
      const sol = $(".alg-sol", box);
      $(".work", sol).textContent = item.sol + " Answer: " + item.ans;

      function check() {
        const val = parseFloat(input.value.replace(",", "."));
        if (!isFinite(val)) { msg.textContent = "Enter a number."; box.classList.remove("is-right", "is-wrong"); return; }
        const right = Math.abs(val - item.ans) <= item.tol + 1e-12;
        box.classList.toggle("is-right", right);
        box.classList.toggle("is-wrong", !right);
        msg.textContent = right ? "Correct." : "Not yet. Recheck the order of operations, or show the solution.";
        if (right) algCorrect.add(i); else algCorrect.delete(i);
        updateAlgScore();
      }
      checkBtn.addEventListener("click", check);
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
      solBtn.addEventListener("click", () => { sol.hidden = !sol.hidden; solBtn.textContent = sol.hidden ? "Show solution" : "Hide solution"; });
      algebraBox.appendChild(box);
    });
  }
  $("#algReset").addEventListener("click", renderAlgebra);
  renderAlgebra();

  /* ---------- quiz ---------- */
  const quizData = [
    { q: "What distribution do you use for a mean when the population standard deviation is known?", o: ["Z-distribution", "T-distribution", "Chi-square"], a: 0, e: "Lesson 7.1: when σ is known, use Z." },
    { q: "What is the formula for degrees of freedom?", o: ["n + 1", "n − 1", "n × 2"], a: 1, e: "Subtract 1 from the sample size. If n = 10, df = 9." },
    { q: "If X = 30 and n = 100, what is p̂?", o: ["0.03", "0.70", "0.30"], a: 2, e: "p̂ = X ÷ n = 30 ÷ 100 = 0.30." },
    { q: "If p̂ = 0.35, what is q̂?", o: ["0.65", "0.35", "1.35"], a: 0, e: "q̂ = 1 − p̂ = 1 − 0.35 = 0.65." },
    { q: "Which distribution is used for confidence intervals of variance and standard deviation?", o: ["Z", "t", "Chi-square"], a: 2, e: "Lesson 7.4 uses chi-square with df = n − 1." },
    { q: "A minimum sample size calculation gives 121.94. What do you report?", o: ["121", "122", "121.94"], a: 1, e: "Always round a required sample size up to the next whole number." },
    { q: "A problem gives n = 12, x̄ = 19.2 and a sample variance of 4.41, with σ unknown. What is the first step?", o: ["Use z = 1.96 right away", "Take √4.41 = 2.1 to get s, then use t with df = 11", "Use the chi-square table"], a: 1, e: "σ is unknown, so use t. The formula needs s, and s = √(variance)." },
    { q: "In a variance interval, which chi-square value goes under the LOWER limit?", o: ["The larger one (χ² right)", "The smaller one (χ² left)", "Either one"], a: 0, e: "Dividing by the larger number gives the smaller result, which is the lower limit." },
    { q: "For a 94% confidence level, what is α/2?", o: ["0.06", "0.03", "0.94"], a: 1, e: "α = 1 − 0.94 = 0.06, and α/2 = 0.03. The area to the left of zα/2 is 0.97." },
    { q: "Compared with a 95% interval from the same data, a 99% interval is…", o: ["Narrower", "The same width", "Wider"], a: 2, e: "A higher confidence level uses a larger critical value, so the margin of error grows." },
    { q: "A variance interval is (1.5, 5.5). What is the standard deviation interval?", o: ["(1.5, 5.5)", "(1.2, 2.3)", "(2.25, 30.25)"], a: 1, e: "Take the square root of both endpoints: √1.5 ≈ 1.2 and √5.5 ≈ 2.3." },
    { q: "“154 of 200 people watched educational TV.” Which interval do you build?", o: ["Mean with σ known", "Mean with σ unknown", "Proportion"], a: 2, e: "A count out of a total is a proportion: p̂ = 154/200 = 0.77." }
  ];

  const quizBox = $("#quizBox");
  let qi = 0, score = 0, answered = false;

  function renderQuiz() {
    quizBox.innerHTML = "";
    if (qi >= quizData.length) {
      const msg = score === quizData.length ? "Perfect score." : score >= quizData.length * 0.75 ? "Strong work. Review the ones you missed." : "Keep practicing. Reread the lessons and try again.";
      quizBox.innerHTML = `<div class="quiz-score">${score} / ${quizData.length}</div><p>${msg}</p>`;
      const again = document.createElement("button");
      again.className = "btn primary"; again.type = "button"; again.textContent = "Try again";
      again.addEventListener("click", () => { qi = 0; score = 0; renderQuiz(); });
      quizBox.appendChild(again);
      return;
    }
    const item = quizData[qi];
    answered = false;
    const meta = document.createElement("div");
    meta.className = "quiz-meta";
    meta.innerHTML = `<span>Question ${qi + 1} of ${quizData.length}</span><span>Score: ${score}</span>`;
    const q = document.createElement("p");
    q.className = "quiz-q"; q.textContent = item.q;
    const opts = document.createElement("div");
    opts.className = "quiz-opts";
    const explain = document.createElement("div");
    explain.className = "quiz-explain"; explain.hidden = true; explain.setAttribute("aria-live", "polite");
    const actions = document.createElement("div");
    actions.className = "quiz-actions";
    const next = document.createElement("button");
    next.className = "btn primary"; next.type = "button"; next.hidden = true;
    next.textContent = qi === quizData.length - 1 ? "See score" : "Next question";
    next.addEventListener("click", () => { qi++; renderQuiz(); });
    actions.appendChild(next);

    item.o.forEach((text, idx) => {
      const b = document.createElement("button");
      b.className = "quiz-opt"; b.type = "button"; b.textContent = text;
      b.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const right = idx === item.a;
        if (right) score++;
        $$(".quiz-opt", opts).forEach((o, i) => {
          o.disabled = true;
          if (i === item.a) o.classList.add("is-right");
          else if (i === idx) o.classList.add("is-wrong");
        });
        explain.innerHTML = `<strong>${right ? "Correct." : "Not quite."}</strong> ${item.e}`;
        explain.hidden = false;
        next.hidden = false;
        next.focus();
        $(".quiz-meta span:last-child", quizBox).textContent = "Score: " + score;
      });
      opts.appendChild(b);
    });
    quizBox.append(meta, q, opts, explain, actions);
  }
  renderQuiz();

  /* ---------- calculators ---------- */
  function invNorm(pr) {
    const a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
    const b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
    const c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
    const d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
    const plow = 0.02425;
    const tail = (q) => (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    if (pr < plow) return tail(Math.sqrt(-2 * Math.log(pr)));
    if (pr > 1 - plow) return -tail(Math.sqrt(-2 * Math.log(1 - pr)));
    const q = pr - 0.5, r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q /
           (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  const zFor = (confPct) => Math.round(invNorm(1 - (1 - confPct / 100) / 2) * 1000) / 1000;
  const f = (x, d) => Number(x).toFixed(d === undefined ? 4 : d);

  const calcDefs = {
    z: {
      fields: [["xbar", "Sample mean (x̄)", 16.6], ["sigma", "Population SD (σ)", 2.8], ["n", "Sample size (n)", 35], ["conf", "Confidence level (%)", 95]],
      run(v) {
        const z = zFor(v.conf), se = v.sigma / Math.sqrt(v.n), E = z * se;
        return w(`z = ${f(z, 3)}\nσ/√n = ${v.sigma} ÷ ${f(Math.sqrt(v.n))} = ${f(se)}\nE = ${f(z, 3)} × ${f(se)} = ${f(E)}\nLower = ${v.xbar} − ${f(E)} = ${f(v.xbar - E)}\nUpper = ${v.xbar} + ${f(E)} = ${f(v.xbar + E)}`) +
               fin(`${v.conf}% CI: (${f(v.xbar - E)}, ${f(v.xbar + E)})`);
      }
    },
    t: {
      fields: [["xbar", "Sample mean (x̄)", 7.1], ["s", "Sample SD (s)", 0.78], ["n", "Sample size (n)", 10], ["tval", "t value from the table", 2.262, "Use df = n − 1 and your confidence level."]],
      run(v) {
        const se = v.s / Math.sqrt(v.n), E = v.tval * se;
        return w(`df = ${v.n} − 1 = ${v.n - 1}\ns/√n = ${v.s} ÷ ${f(Math.sqrt(v.n))} = ${f(se)}\nE = ${v.tval} × ${f(se)} = ${f(E)}\nLower = ${v.xbar} − ${f(E)} = ${f(v.xbar - E)}\nUpper = ${v.xbar} + ${f(E)} = ${f(v.xbar + E)}`) +
               fin(`CI: (${f(v.xbar - E)}, ${f(v.xbar + E)})`);
      }
    },
    p: {
      fields: [["x", "Number with the trait (X)", 154], ["n", "Sample size (n)", 200], ["conf", "Confidence level (%)", 90]],
      run(v) {
        if (v.x > v.n) throw new Error("X cannot be larger than n.");
        const ph = v.x / v.n, qh = 1 - ph, z = zFor(v.conf);
        const inner = (ph * qh) / v.n, root = Math.sqrt(inner), E = z * root;
        const okCond = v.n * ph >= 5 && v.n * qh >= 5;
        return w(`p̂ = ${v.x} ÷ ${v.n} = ${f(ph)}\nq̂ = 1 − ${f(ph)} = ${f(qh)}\nz = ${f(z, 3)}\np̂q̂/n = ${f(ph * qh, 6)} ÷ ${v.n} = ${f(inner, 7)}\n√ = ${f(root, 5)}\nE = ${f(z, 3)} × ${f(root, 5)} = ${f(E, 5)}\nLower = ${f(ph - E, 5)}\nUpper = ${f(ph + E, 5)}`) +
               fin(`${v.conf}% CI: (${f(ph - E)}, ${f(ph + E)}), or ${f((ph - E) * 100, 2)}% to ${f((ph + E) * 100, 2)}%`) +
               p(`Condition check: np̂ = ${f(v.n * ph, 1)} and nq̂ = ${f(v.n * qh, 1)}. ${okCond ? "Both are at least 5, so the formula applies." : "At least one is below 5, so this formula should not be used."}`);
      }
    },
    n: {
      fields: [["sigma", "Population SD (σ)", 6.43], ["E", "Margin of error (E)", 1.5], ["conf", "Confidence level (%)", 99]],
      run(v) {
        const z = zFor(v.conf), raw = Math.pow((z * v.sigma) / v.E, 2);
        return w(`z = ${f(z, 3)}\nz × σ = ${f(z * v.sigma)}\n(z × σ) ÷ E = ${f((z * v.sigma) / v.E)}\nsquared = ${f(raw, 2)}`) +
               fin(`n = ${Math.ceil(raw - 1e-9)} (round up)`);
      }
    },
    v: {
      fields: [["n", "Sample size (n)", 25], ["s", "Sample SD (s)", 462], ["right", "χ² right (larger value)", 39.364, "From the table, df = n − 1."], ["left", "χ² left (smaller value)", 12.401]],
      run(v) {
        const s2 = v.s * v.s, num = (v.n - 1) * s2, lo = num / v.right, hi = num / v.left;
        return w(`df = ${v.n} − 1 = ${v.n - 1}\ns² = ${v.s}² = ${f(s2, 4)}\n(n − 1)s² = ${f(num, 4)}\nLower variance = ${f(num, 2)} ÷ ${v.right} = ${f(lo, 2)}\nUpper variance = ${f(num, 2)} ÷ ${v.left} = ${f(hi, 2)}`) +
               fin(`Variance: (${f(lo, 2)}, ${f(hi, 2)})`) +
               w(`Lower SD = √${f(lo, 2)} = ${f(Math.sqrt(lo), 2)}\nUpper SD = √${f(hi, 2)} = ${f(Math.sqrt(hi), 2)}`) +
               fin(`Standard deviation: (${f(Math.sqrt(lo), 2)}, ${f(Math.sqrt(hi), 2)})`);
      }
    }
  };

  const calcBox = $("#calcBox");
  const calcTabs = $$("[data-calc]");
  function renderCalc(key) {
    const def = calcDefs[key];
    calcBox.innerHTML = "";
    const fields = document.createElement("div");
    fields.className = "fields";
    def.fields.forEach(([id, label, val, hint]) => {
      const wrap = document.createElement("div");
      wrap.className = "field";
      wrap.innerHTML = `<label for="c_${id}">${label}</label><input id="c_${id}" type="number" step="any" value="${val}" inputmode="decimal">` + (hint ? `<small>${hint}</small>` : "");
      fields.appendChild(wrap);
    });
    const actions = document.createElement("div");
    actions.className = "calc-actions";
    const go = document.createElement("button");
    go.className = "btn primary"; go.type = "button"; go.textContent = "Calculate";
    actions.appendChild(go);
    const out = document.createElement("div");
    out.className = "calc-out"; out.setAttribute("aria-live", "polite");
    calcBox.append(fields, actions, out);

    function compute() {
      const v = {};
      for (const [id, label] of def.fields) {
        const raw = $("#c_" + id).value;
        const num = parseFloat(raw);
        if (raw === "" || !isFinite(num)) { out.innerHTML = `<p class="calc-err">Enter a number for “${label}”.</p>`; return; }
        v[id] = num;
      }
      if (v.conf !== undefined && (v.conf <= 0 || v.conf >= 100)) { out.innerHTML = '<p class="calc-err">Confidence level must be between 0 and 100.</p>'; return; }
      if ((v.n !== undefined && v.n < 1) || (v.sigma !== undefined && v.sigma <= 0) || (v.s !== undefined && v.s < 0) || (v.E !== undefined && v.E <= 0)) {
        out.innerHTML = '<p class="calc-err">Check your values: n must be at least 1, and σ, s and E must be positive.</p>'; return;
      }
      try { out.innerHTML = def.run(v); } catch (err) { out.innerHTML = `<p class="calc-err">${err.message}</p>`; }
    }
    go.addEventListener("click", compute);
    fields.addEventListener("keydown", (e) => { if (e.key === "Enter") compute(); });
    compute();
  }
  calcTabs.forEach((tab) => tab.addEventListener("click", () => {
    calcTabs.forEach((t) => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", String(t === tab)); });
    renderCalc(tab.dataset.calc);
  }));
  renderCalc("z");
})();
