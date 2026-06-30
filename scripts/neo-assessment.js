(function () {
  const questions = [
    {
      id: "stage",
      title: "What best describes your business today?",
      hint: "This helps locate the current growth stage before we inspect systems.",
      type: "single",
      options: [
        { label: "Just starting to grow", clarity: 46, risk: 42, readiness: 38, bottleneck: "Scaling" },
        { label: "Consistent monthly leads", clarity: 58, risk: 38, readiness: 54, bottleneck: "Conversion" },
        { label: "Growing team and operations", clarity: 52, risk: 50, readiness: 60, bottleneck: "Operations" },
        { label: "Scaling rapidly", clarity: 62, risk: 58, readiness: 72, bottleneck: "Scaling" },
        { label: "Operations feel chaotic", clarity: 26, risk: 78, readiness: 32, bottleneck: "Operations" }
      ]
    },
    {
      id: "leadFlow",
      title: "How do new leads currently enter your business?",
      hint: "Select the channel that feels most representative. Disconnected channels create more leak risk.",
      type: "single",
      options: [
        { label: "Website forms", clarity: 64, risk: 36, readiness: 58, bottleneck: "Acquisition" },
        { label: "Calls", clarity: 50, risk: 48, readiness: 46, bottleneck: "Conversion" },
        { label: "Social media", clarity: 44, risk: 52, readiness: 42, bottleneck: "Acquisition" },
        { label: "Referrals", clarity: 48, risk: 40, readiness: 46, bottleneck: "Acquisition" },
        { label: "Ads", clarity: 56, risk: 44, readiness: 55, bottleneck: "Conversion" },
        { label: "Multiple disconnected channels", clarity: 24, risk: 82, readiness: 34, bottleneck: "Visibility" }
      ]
    },
    {
      id: "crm",
      title: "Do you currently use a CRM system?",
      hint: "CRM maturity is one of the strongest signals for operational clarity.",
      type: "single",
      options: [
        { label: "No CRM", clarity: 18, risk: 78, readiness: 22, bottleneck: "Conversion" },
        { label: "Basic CRM only", clarity: 42, risk: 58, readiness: 42, bottleneck: "Operations" },
        { label: "CRM partially configured", clarity: 58, risk: 44, readiness: 56, bottleneck: "Operations" },
        { label: "CRM integrated with operations", clarity: 84, risk: 22, readiness: 82, bottleneck: "Scaling" },
        { label: "Not sure", clarity: 30, risk: 66, readiness: 34, bottleneck: "Visibility" }
      ]
    },
    {
      id: "followup",
      title: "How fast are new leads contacted?",
      hint: "Response time is often where invisible revenue leakage begins.",
      type: "single",
      options: [
        { label: "Immediately", clarity: 82, risk: 12, readiness: 78, bottleneck: "Scaling" },
        { label: "Within a few hours", clarity: 68, risk: 28, readiness: 64, bottleneck: "Conversion" },
        { label: "Same day", clarity: 54, risk: 44, readiness: 50, bottleneck: "Conversion" },
        { label: "1 to 2 days later", clarity: 34, risk: 74, readiness: 34, bottleneck: "Conversion" },
        { label: "Inconsistent", clarity: 26, risk: 84, readiness: 30, bottleneck: "Operations" }
      ]
    },
    {
      id: "automation",
      title: "How automated are your daily business operations?",
      hint: "Move the slider from fully manual to highly automated.",
      type: "slider"
    },
    {
      id: "alignment",
      title: "Do your marketing, sales, and operations systems work together?",
      hint: "The assessment looks for handoff quality across the whole operating layer.",
      type: "single",
      options: [
        { label: "Completely disconnected", clarity: 18, risk: 82, readiness: 24, bottleneck: "Visibility" },
        { label: "Partially connected", clarity: 46, risk: 56, readiness: 46, bottleneck: "Operations" },
        { label: "Mostly connected", clarity: 70, risk: 34, readiness: 66, bottleneck: "Scaling" },
        { label: "Fully integrated", clarity: 90, risk: 16, readiness: 88, bottleneck: "Scaling" }
      ]
    },
    {
      id: "owner",
      title: "How dependent is the business on the owner?",
      hint: "Owner dependency is a practical signal for whether the system can scale.",
      type: "single",
      options: [
        { label: "Everything depends on the owner", clarity: 24, risk: 74, readiness: 18, bottleneck: "Operations" },
        { label: "Owner manages most operations", clarity: 42, risk: 58, readiness: 38, bottleneck: "Operations" },
        { label: "Team handles daily operations", clarity: 70, risk: 34, readiness: 70, bottleneck: "Scaling" },
        { label: "Business operates independently", clarity: 88, risk: 18, readiness: 90, bottleneck: "Scaling" }
      ]
    },
    {
      id: "visibility",
      title: "Can you clearly see where revenue leaks happen?",
      hint: "Visibility turns vague growth anxiety into specific operating work.",
      type: "single",
      options: [
        { label: "No visibility", clarity: 18, risk: 86, readiness: 24, bottleneck: "Visibility" },
        { label: "Partial visibility", clarity: 42, risk: 60, readiness: 42, bottleneck: "Visibility" },
        { label: "Some reporting exists", clarity: 62, risk: 42, readiness: 60, bottleneck: "Operations" },
        { label: "Full operational visibility", clarity: 88, risk: 18, readiness: 86, bottleneck: "Scaling" }
      ]
    },
    {
      id: "website",
      title: "Does your website actively support growth?",
      hint: "The website is treated as capture infrastructure, not just a brochure.",
      type: "single",
      options: [
        { label: "We do not really use it", clarity: 26, risk: 70, readiness: 28, bottleneck: "Acquisition" },
        { label: "Informational only", clarity: 42, risk: 58, readiness: 40, bottleneck: "Acquisition" },
        { label: "Generates some leads", clarity: 62, risk: 40, readiness: 60, bottleneck: "Conversion" },
        { label: "Connected to CRM and automation", clarity: 82, risk: 22, readiness: 82, bottleneck: "Scaling" },
        { label: "Fully optimized growth asset", clarity: 90, risk: 14, readiness: 90, bottleneck: "Scaling" }
      ]
    },
    {
      id: "pain",
      title: "What feels like the biggest bottleneck right now?",
      hint: "This answer gives the result its strategic recommendation.",
      type: "single",
      options: [
        { label: "Not enough leads", clarity: 48, risk: 56, readiness: 46, bottleneck: "Acquisition" },
        { label: "Leads do not convert", clarity: 44, risk: 68, readiness: 42, bottleneck: "Conversion" },
        { label: "Team chaos", clarity: 30, risk: 70, readiness: 34, bottleneck: "Operations" },
        { label: "Manual operations", clarity: 34, risk: 62, readiness: 28, bottleneck: "Operations" },
        { label: "Slow processes", clarity: 42, risk: 58, readiness: 38, bottleneck: "Operations" },
        { label: "Lack of visibility", clarity: 26, risk: 76, readiness: 34, bottleneck: "Visibility" },
        { label: "Scaling problems", clarity: 46, risk: 58, readiness: 50, bottleneck: "Scaling" }
      ]
    }
  ];

  const loadingMessages = [
    "Good. We are mapping the shape of your current growth system.",
    "A few signals are already pointing to where opportunities may be leaking.",
    "Now connecting marketing, sales, and operations into one package view.",
    "Almost there. The useful part is not the score, it is the pattern behind it.",
    "Building your infrastructure snapshot."
  ];

  const state = { index: 0, answers: {}, selected: null, slider: 50 };
  let quizResultScores = null;

  const body = document.getElementById("quizBody");
  const label = document.getElementById("quizLabel");
  const meta = document.getElementById("quizMeta");
  const progress = document.getElementById("progressBar");

  function openToolTab(tabName, shouldScroll = true) {
    document.querySelectorAll(".tool__tab").forEach(tab => {
      const isActive = tab.dataset.tab === tabName;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
    });
    document.querySelectorAll(".tool__panel").forEach(panel => {
      panel.classList.toggle("is-active", panel.dataset.panel === tabName);
    });
    if (shouldScroll) {
      const assessment = document.getElementById("assessment");
      const navHeight = document.querySelector(".site-nav")?.offsetHeight || 0;
      const top = assessment.getBoundingClientRect().top + window.scrollY - navHeight - 20;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-open-tab]");
    if (!trigger) return;
    event.preventDefault();
    openToolTab(trigger.dataset.openTab);
  });

  document.querySelectorAll(".tool__tab").forEach(tab => {
    tab.addEventListener("click", () => openToolTab(tab.dataset.tab, false));
  });

  function average(values) {
    return Math.round(values.reduce((sum, value) => sum + value, 0) / Math.max(values.length, 1));
  }

  function currentScores() {
    const answers = Object.values(state.answers);
    if (!answers.length) return null;
    return {
      clarity: average(answers.map(a => a.clarity)),
      risk: average(answers.map(a => a.risk)),
      readiness: average(answers.map(a => a.readiness)),
      bottleneck: dominantBottleneck(answers)
    };
  }

  function dominantBottleneck(answers) {
    const counts = {};
    answers.forEach(answer => { counts[answer.bottleneck] = (counts[answer.bottleneck] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "--";
  }

  function updateSidePanel() {
    const scores = currentScores();
    document.getElementById("sideClarity").textContent = scores ? scores.clarity + "/100" : "--";
    document.getElementById("sideRisk").textContent = scores ? scores.risk + "/100" : "--";
    document.getElementById("sideReadiness").textContent = scores ? scores.readiness + "/100" : "--";
    document.getElementById("sideBottleneck").textContent = scores ? scores.bottleneck : "--";
  }

  function setProgress() {
    progress.style.setProperty("--progress", Math.round((state.index / questions.length) * 100) + "%");
  }

  function renderQuestion() {
    const question = questions[state.index];
    state.selected = state.answers[question.id] || null;
    state.slider = question.type === "slider" && state.answers[question.id] ? state.answers[question.id].value : 50;

    label.textContent = `Question ${state.index + 1} of ${questions.length}`;
    meta.textContent = "Operational clarity, revenue leak risk, and growth readiness.";
    setProgress();
    updateSidePanel();

    const optionsHtml = question.type === "single"
      ? `<div class="options">${question.options.map((option, index) => `<button class="option ${state.selected?.label === option.label ? "is-selected" : ""}" type="button" data-option="${index}">${option.label}</button>`).join("")}</div>`
      : `<div class="slider-wrap"><input id="automationSlider" type="range" min="0" max="100" value="${state.slider}"><div class="slider-labels"><span>Fully manual</span><strong id="sliderValue">${state.slider}</strong><span>Highly automated</span></div></div>`;

    body.innerHTML = `
      <h3>${question.title}</h3>
      <p class="hint">${question.hint}</p>
      ${optionsHtml}
      <div class="quiz__actions">
        <button class="btn" type="button" id="backBtn" ${state.index === 0 ? "disabled" : ""}>Back</button>
        <button class="btn btn--dark" type="button" id="nextBtn" ${question.type === "single" && !state.selected ? "disabled" : ""}>${state.index === questions.length - 1 ? "Build results" : "Next"}</button>
      </div>
    `;

    body.querySelectorAll("[data-option]").forEach(button => {
      button.addEventListener("click", () => {
        const option = question.options[Number(button.dataset.option)];
        state.selected = option;
        state.answers[question.id] = option;
        renderQuestion();
      });
    });

    const slider = document.getElementById("automationSlider");
    if (slider) {
      slider.addEventListener("input", () => {
        const value = Number(slider.value);
        state.slider = value;
        document.getElementById("sliderValue").textContent = value;
        state.answers[question.id] = {
          label: String(value),
          value,
          clarity: value,
          risk: 100 - value,
          readiness: value,
          bottleneck: value < 40 ? "Operations" : value < 70 ? "Scaling" : "Visibility"
        };
        updateSidePanel();
      });
      if (!state.answers[question.id]) slider.dispatchEvent(new Event("input"));
    }

    document.getElementById("backBtn").addEventListener("click", () => {
      if (state.index > 0) { state.index -= 1; renderQuestion(); }
    });

    document.getElementById("nextBtn").addEventListener("click", () => {
      if (state.index === questions.length - 1) { renderLoading(renderResult); return; }
      const shouldLoad = [0, 2, 5].includes(state.index);
      state.index += 1;
      if (shouldLoad) renderLoading(renderQuestion);
      else renderQuestion();
    });
  }

  function renderLoading(callback) {
    const message = loadingMessages[Math.min(Math.floor(state.index / 2), loadingMessages.length - 1)];
    label.textContent = "Reading signals";
    meta.textContent = "Short context pause.";
    progress.style.setProperty("--progress", Math.round((state.index / questions.length) * 100) + "%");
    body.innerHTML = `
      <div class="loading">
        <div>
          <div class="loading__ring" aria-hidden="true"></div>
          <h3>${message}</h3>
          <p class="hint">This pause keeps the assessment feeling intentional and gives the user a reason to continue.</p>
        </div>
      </div>
    `;
    window.setTimeout(callback, 850);
  }

  function resultHeadline(scores) {
    if (scores.clarity < 40 || scores.risk > 68) return "Your growth systems are creating operational friction.";
    if (scores.clarity < 70) return "Your business is growing faster than your infrastructure.";
    return "Your systems are positioned for scalable growth.";
  }

  function recommendationsFor(bottleneck) {
    const map = {
      Acquisition: ["Clarify the offer and lead channels.", "Connect campaigns to a focused website capture path.", "Track lead source quality before increasing spend."],
      Conversion: ["Connect forms, calls, and CRM into one response workflow.", "Define follow-up timing and owner for every lead.", "Measure response speed and stage conversion."],
      Operations: ["Reduce owner-dependent handoffs.", "Create a shared CRM operating view.", "Automate repeated statuses, reminders, and intake tasks."],
      Visibility: ["Build a simple revenue-leak dashboard.", "Track lead source, response time, stage, and next step.", "Connect reporting across website, CRM, and calls."],
      Scaling: ["Standardize the workflows that are already working.", "Connect marketing, CRM, calls, and reporting before volume increases.", "Turn the operating model into a repeatable system."]
    };
    return map[bottleneck] || map.Operations;
  }

  const recommendationFromAnswers = window.NEOQuizCalculatorLogic?.recommendationFromAnswers;
  if (typeof recommendationFromAnswers !== "function") {
    throw new Error("NEO quiz calculator recommendation logic is not loaded.");
  }

  function setModuleEnabled(name, value) {
    const input = calcEl(`${name}Enabled`);
    if (input) input.checked = value;
  }

  function applyRecommendedPackage(scores) {
    const recommendation = recommendationFromAnswers(state.answers, scores);
    Object.entries(recommendation.modules).forEach(([name, value]) => setModuleEnabled(name, value));
    renderCalculator();
  }

  function quizAnswersSummary() {
    return questions
      .filter(question => state.answers[question.id])
      .map(question => `${question.title}: ${state.answers[question.id].label}`)
      .join("\n");
  }

  function renderResult() {
    const scores = currentScores() || { clarity: 50, risk: 50, readiness: 50, bottleneck: "Operations" };
    quizResultScores = scores;
    label.textContent = "Assessment result";
    meta.textContent = "Package context summary";
    progress.style.setProperty("--progress", "100%");
    updateSidePanel();
    applyRecommendedPackage(scores);

    body.innerHTML = `
      <h3>${resultHeadline(scores)}</h3>
      <p class="hint">Primary bottleneck: <strong>${scores.bottleneck}</strong>. Businesses with similar setups often lose opportunities through slow response, fragmented context, or missing visibility.</p>
      <div class="result-grid">
        <article class="score-card"><span>Operational clarity</span><strong>${scores.clarity}</strong><div class="bar"><span style="--value:${scores.clarity}%"></span></div></article>
        <article class="score-card"><span>Revenue leak risk</span><strong>${scores.risk}</strong><div class="bar"><span style="--value:${scores.risk}%"></span></div></article>
        <article class="score-card"><span>Growth readiness</span><strong>${scores.readiness}</strong><div class="bar"><span style="--value:${scores.readiness}%"></span></div></article>
      </div>
      <h3>Recommended next moves</h3>
      <ul class="recommendations">${recommendationsFor(scores.bottleneck).map(item => `<li>${item}</li>`).join("")}</ul>
      <div class="quiz__actions">
        <button class="btn" type="button" id="restartBtn">Restart</button>
        <a class="btn btn--dark" href="#calculator" data-open-tab="calc">Configure package</a>
      </div>
    `;

    document.getElementById("restartBtn").addEventListener("click", () => {
      state.index = 0;
      state.answers = {};
      renderQuestion();
    });
  }

  renderQuestion();

  const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const calcEl = id => document.getElementById(id);
  const numberFrom = id => {
    const input = calcEl(id);
    if (!input) return 0;
    const value = Number(input.value);
    return Number.isFinite(value) ? Math.max(0, value) : 0;
  };
  const enabled = name => calcEl(`${name}Enabled`).checked;
  let calculatorSnapshot = null;

  function businessOutlookFor(selection) {
    const outcomes = [];
    if (selection.marketing) outcomes.push({ title: "More consistent demand", text: "Marketing and SMM create a clearer acquisition engine instead of irregular promotion." });
    if (selection.website) outcomes.push({ title: "A stronger front door", text: "Website and capture work make it easier for visitors to understand the offer and take action." });
    if (selection.crm) outcomes.push({ title: "Cleaner operating visibility", text: "CRM and automation give leads, clients, statuses, and follow-up one shared place." });
    if (selection.calls) outcomes.push({ title: "Faster response", text: "Calls and response workflows reduce missed inbound opportunities and slow handoffs." });
    if (outcomes.length === 0) outcomes.push({ title: "Select modules", text: "Choose at least one module to see the expected business outcomes." });
    outcomes.push({ title: "By month 6", text: "The business should have a repeatable infrastructure layer instead of scattered tools and manual coordination." });
    return outcomes;
  }

  function renderCalculator() {
    const teamSize = numberFrom("teamSize");
    const systemUsersInput = numberFrom("systemUsers");
    const roundedSystemUsers = systemUsersInput === 0 ? 0 : Math.ceil(systemUsersInput / 5) * 5;
    const phoneNumbers = numberFrom("phoneNumbers");
    calcEl("teamSizeVal").textContent = teamSize;

    const marketing = enabled("marketing");
    const crm = enabled("crm");
    const calls = enabled("calls");
    const website = enabled("website");
    const pricing = {
      marketingService: 1500, crmService: 420, callsService: 260, websiteService: 180,
      crmSeat: 28, callSeat: 29, phoneNumber: 7.0782,
      crmSetupBase: 650, callsSetupBase: 420, websiteSetup: 900, marketingSetup: 500
    };

    const leadMultiplier = teamSize >= 80 ? 1.8 : teamSize >= 35 ? 1.35 : 1;
    const servicesMonthly =
      (marketing ? pricing.marketingService * leadMultiplier : 0) +
      (crm ? pricing.crmService : 0) +
      (calls ? pricing.callsService : 0) +
      (website ? pricing.websiteService : 0);

    const crmSeats = crm ? Math.max(roundedSystemUsers, 3) : 0;
    const callUsers = calls ? Math.max(roundedSystemUsers, 1) : 0;
    const subscriptionsMonthly =
      crmSeats * pricing.crmSeat +
      callUsers * pricing.callSeat +
      (calls ? phoneNumbers * pricing.phoneNumber : 0);

    const setup =
      (marketing ? pricing.marketingSetup : 0) +
      (crm ? pricing.crmSetupBase + roundedSystemUsers * 35 : 0) +
      (calls ? pricing.callsSetupBase + roundedSystemUsers * 25 + phoneNumbers * 35 : 0) +
      (website ? pricing.websiteSetup : 0);

    const subscriptionMonths = 6;
    const recurringMonthly = servicesMonthly + subscriptionsMonthly;
    const monthly = recurringMonthly + setup / subscriptionMonths;
    const six = monthly * subscriptionMonths;

    calcEl("monthlyEstimate").textContent = money.format(monthly);
    calcEl("sixMonthEstimate").textContent = money.format(six);
    calcEl("estimateTitle").textContent = "Package estimate";

    ["marketing", "crm", "calls", "website"].forEach(name => {
      document.querySelector(`[data-calc-card="${name}"]`).classList.toggle("is-on", enabled(name));
    });

    const modules = [
      marketing && "Lead generation: steady demand starting from 5 qualified leads/month",
      crm && `Client automation: ${crmSeats} CRM seats`,
      calls && `Calls: ${callUsers} users and ${phoneNumbers} phone number${phoneNumbers === 1 ? "" : "s"}`,
      website && "Website: front door, forms and CRM handoff"
    ].filter(Boolean);

    calcEl("selectedModules").innerHTML = modules.length
      ? modules.map(module => `<li>${module}</li>`).join("")
      : "<li>Select at least one module.</li>";
    calcEl("businessOutlook").innerHTML = businessOutlookFor({ marketing, crm, calls, website })
      .map(outcome => `<article class="outlook-item"><strong>${outcome.title}</strong><p>${outcome.text}</p></article>`)
      .join("");

    calculatorSnapshot = {
      teamSize, systemUsers: systemUsersInput, roundedSystemUsers, crmSeats, callUsers, phoneNumbers, modules,
      businessOutlook: businessOutlookFor({ marketing, crm, calls, website }),
      servicesMonthly: money.format(servicesMonthly),
      subscriptionsMonthly: money.format(subscriptionsMonthly),
      recurringMonthly: money.format(recurringMonthly),
      monthly: money.format(monthly),
      setup: money.format(setup),
      sixMonth: money.format(six),
      subscriptionMonths
    };
    syncFormSummary();
  }

  function renderSummaryPreview({ scores, recommendation }) {
    const preview = document.getElementById("packageSummaryPreview");
    if (!preview || !calculatorSnapshot) return;
    const assessmentLabel = scores ? `${scores.bottleneck} bottleneck` : "Quiz not completed yet";
    const packageLabel = recommendation ? recommendation.title : "Configured package";
    preview.innerHTML = `
      <div class="summary-preview__grid">
        <div class="summary-preview__item"><span>Assessment</span><strong>${assessmentLabel}</strong></div>
        <div class="summary-preview__item"><span>Package</span><strong>${packageLabel}</strong></div>
        <div class="summary-preview__item"><span>Monthly</span><strong>${calculatorSnapshot.monthly}</strong></div>
        <div class="summary-preview__item"><span>6-month subscription</span><strong>${calculatorSnapshot.sixMonth}</strong></div>
      </div>
      <div class="summary-preview__item">
        <span>Selected modules</span>
        <p>${calculatorSnapshot.modules.length ? calculatorSnapshot.modules.join("<br>") : "No modules selected"}</p>
      </div>
      <p style="margin:0;color:#7A7A85;font-size:13px">The full request payload, including quiz answers and package details, will be sent with the form.</p>
    `;
  }

  function syncFormSummary() {
    const field = document.getElementById("packageSummary");
    if (!field || !calculatorSnapshot) return;
    const scores = quizResultScores;
    const recommendation = scores ? recommendationFromAnswers(state.answers, scores) : null;
    const summary = [
      "NEO request summary",
      "",
      scores ? `Assessment result: ${scores.bottleneck}` : "Assessment result: not completed yet",
      scores ? `Operational clarity: ${scores.clarity}/100` : "",
      scores ? `Revenue leak risk: ${scores.risk}/100` : "",
      scores ? `Growth readiness: ${scores.readiness}/100` : "",
      recommendation ? `Package: ${recommendation.title}` : "Package: configured package by default",
      "",
      "Selected modules:",
      calculatorSnapshot.modules.length ? calculatorSnapshot.modules.map(module => `- ${module}`).join("\n") : "- No modules selected",
      "",
      `Estimated monthly package: ${calculatorSnapshot.monthly}`,
      `Recurring monthly before setup amortization: ${calculatorSnapshot.recurringMonthly}`,
      `6-month subscription estimate: ${calculatorSnapshot.sixMonth}`,
      "Minimum contract: 6 months. Then continue with NEO or run it yourself.",
      "",
      "6-month business outlook:",
      calculatorSnapshot.businessOutlook.map(outcome => `- ${outcome.title}: ${outcome.text}`).join("\n"),
      "",
      "Business scale:",
      `- Team size: ${calculatorSnapshot.teamSize} people`,
      `- CRM + call users input: ${calculatorSnapshot.systemUsers} people`,
      `- Rounded system users for estimate: ${calculatorSnapshot.roundedSystemUsers} people`,
      `- CRM: ${calculatorSnapshot.crmSeats} seats`,
      `- Telephony: ${calculatorSnapshot.callUsers} users, ${calculatorSnapshot.phoneNumbers} number(s)`,
      "",
      "Assessment answers:",
      quizAnswersSummary() || "Not completed yet"
    ].filter(line => line !== "").join("\n");
    field.value = summary;
    renderSummaryPreview({ scores, recommendation });

    const teamField = document.querySelector('input[name="team"]');
    if (teamField) teamField.value = calculatorSnapshot.teamSize;

    const contextField = document.querySelector('textarea[name="context"]');
    if (contextField && !contextField.dataset.userEdited) {
      contextField.value = scores
        ? `Primary bottleneck: ${scores.bottleneck}. Package: ${recommendation.title}.`
        : "Package configured before assessment completion.";
    }
  }

  document.querySelectorAll("#calculator input, #calculator select").forEach(element => {
    element.addEventListener("input", renderCalculator);
    element.addEventListener("change", renderCalculator);
  });
  calcEl("teamSize").addEventListener("input", renderCalculator);
  document.querySelector('textarea[name="context"]').addEventListener("input", event => {
    event.target.dataset.userEdited = "true";
  });
  renderCalculator();

  document.getElementById("quoteForm").addEventListener("submit", event => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) { event.currentTarget.reportValidity(); return; }
    syncFormSummary();
    const formData = new FormData(event.currentTarget);
    const mailBody = encodeURIComponent([...formData.entries()].map(([key, value]) => `${key}: ${value}`).join("\n\n"));
    window.location.href = `mailto:hello@neo.studio?subject=NEO%20package%20request&body=${mailBody}`;
    document.getElementById("formSuccess").classList.add("is-on");
  });
})();
