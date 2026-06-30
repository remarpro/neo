(function (window) {
  const threshold = 2;

  const rules = {
    stage: {
      "Just starting to grow": [
        ["marketing", 3, "Early growth needs a clearer demand engine."],
        ["website", 2, "The business needs a simple front door for capture."],
        ["crm", 1]
      ],
      "Consistent monthly leads": [
        ["marketing", -4],
        ["crm", 2, "Leads already exist, so the priority is handling and visibility."],
        ["calls", 1],
        ["website", 1]
      ],
      "Growing team and operations": [
        ["marketing", -2],
        ["crm", 3, "Team growth creates handoff and ownership problems."],
        ["calls", 2]
      ],
      "Scaling rapidly": [
        ["marketing", -2],
        ["crm", 3, "Scale pressure needs a repeatable operating layer."],
        ["calls", 2],
        ["website", 1]
      ],
      "Operations feel chaotic": [
        ["marketing", -3],
        ["crm", 4, "Operational chaos points to automation and shared context."],
        ["calls", 2]
      ]
    },
    leadFlow: {
      "Website forms": [
        ["marketing", -1],
        ["website", 2, "Website forms need a stronger capture-to-CRM handoff."],
        ["crm", 2]
      ],
      Calls: [
        ["marketing", -1],
        ["calls", 3, "Calls are a primary intake channel."],
        ["crm", 2]
      ],
      "Social media": [
        ["website", 1],
        ["crm", 2, "Social leads need a place to land and be followed up."]
      ],
      Referrals: [
        ["marketing", -1],
        ["website", 1],
        ["crm", 2, "Referral demand needs clean intake and follow-up."]
      ],
      Ads: [
        ["marketing", -1],
        ["website", 2, "Ad traffic needs a clear conversion path."],
        ["crm", 2]
      ],
      "Multiple disconnected channels": [
        ["marketing", -2],
        ["crm", 4, "Disconnected lead channels need one shared operating view."],
        ["website", 2],
        ["calls", 2]
      ]
    },
    crm: {
      "No CRM": [["crm", 4, "No CRM makes client context and next steps hard to manage."]],
      "Basic CRM only": [["crm", 3, "A basic CRM needs stronger workflows and automation."]],
      "CRM partially configured": [["crm", 2, "A partial CRM should be connected to the actual operating flow."]],
      "CRM integrated with operations": [["crm", -2]],
      "Not sure": [["crm", 3, "CRM uncertainty points to unclear process ownership."]]
    },
    followup: {
      Immediately: [
        ["calls", -2],
        ["crm", -1]
      ],
      "Within a few hours": [["crm", 1]],
      "Same day": [
        ["crm", 2, "Same-day follow-up still benefits from clearer ownership."],
        ["calls", 1]
      ],
      "1 to 2 days later": [
        ["crm", 2],
        ["calls", 3, "Slow response creates missed-opportunity risk."]
      ],
      Inconsistent: [
        ["crm", 3],
        ["calls", 3, "Inconsistent response needs routing, reminders, and ownership."]
      ]
    },
    alignment: {
      "Completely disconnected": [
        ["crm", 4, "Disconnected systems need one connected operating layer."],
        ["website", 1],
        ["calls", 1]
      ],
      "Partially connected": [["crm", 2, "Partial connection still leaves handoff risk."]],
      "Fully integrated": [["crm", -2]]
    },
    owner: {
      "Everything depends on the owner": [
        ["crm", 4, "Owner dependency needs process visibility and automation."],
        ["calls", 1]
      ],
      "Owner manages most operations": [["crm", 3, "The business needs to reduce owner-held context."]],
      "Business operates independently": [["crm", -1]]
    },
    visibility: {
      "No visibility": [["crm", 4, "No visibility points to CRM, dashboards, and clean operating data."]],
      "Partial visibility": [["crm", 3, "Partial visibility needs a clearer source of truth."]],
      "Some reporting exists": [["crm", 1]],
      "Full operational visibility": [["crm", -1]]
    },
    website: {
      "We do not really use it": [["website", 4, "The website is not yet working as capture infrastructure."]],
      "Informational only": [["website", 3, "An informational site needs a clearer conversion path."]],
      "Generates some leads": [
        ["marketing", -2],
        ["website", 1],
        ["crm", 2, "Existing website leads need better handoff and follow-up."]
      ],
      "Connected to CRM and automation": [["website", -2]],
      "Fully optimized growth asset": [
        ["website", -3],
        ["marketing", -1]
      ]
    },
    pain: {
      "Not enough leads": [
        ["marketing", 5, "The user explicitly needs more demand."],
        ["website", 2]
      ],
      "Leads do not convert": [
        ["marketing", -2],
        ["website", 2, "Conversion issues need stronger capture and handoff."],
        ["crm", 3],
        ["calls", 2]
      ],
      "Team chaos": [
        ["marketing", -2],
        ["crm", 4, "Team chaos points to workflows, ownership, and automation."],
        ["calls", 2]
      ],
      "Manual operations": [["crm", 4, "Manual operations need automation."]],
      "Slow processes": [
        ["crm", 3, "Slow processes need clearer workflows."],
        ["calls", 1]
      ],
      "Lack of visibility": [["crm", 4, "Lack of visibility needs a source of truth."]],
      "Scaling problems": [
        ["marketing", -2],
        ["crm", 3, "Scaling problems need repeatable systems."],
        ["calls", 2],
        ["website", 1]
      ]
    }
  };

  function packageTitleFor(modules) {
    if (modules.marketing && modules.website && modules.crm && modules.calls) return "Full Growth Infrastructure Package";
    if (modules.marketing && modules.website) return "Acquisition and Capture Package";
    if (!modules.marketing && modules.crm && modules.calls && modules.website) return "Conversion and Operating Layer Package";
    if (!modules.marketing && modules.crm && modules.calls) return "Operations and Response Package";
    if (!modules.marketing && modules.crm && modules.website) return "Visibility and Capture Package";
    if (modules.crm && !modules.marketing && !modules.website && !modules.calls) return "Automation and Visibility Package";
    return "Configured Operating Layer Package";
  }

  function recommendationFromAnswers(answers, scores) {
    const moduleScores = { marketing: 0, website: 0, crm: 0, calls: 0 };
    const reasons = [];
    const answer = id => answers?.[id]?.label;
    const add = (module, points, reason) => {
      moduleScores[module] += points;
      if (points > 0 && reason) reasons.push(reason);
    };

    Object.keys(rules).forEach(questionId => {
      const selectedRules = rules[questionId][answer(questionId)] || [];
      selectedRules.forEach(rule => add(rule[0], rule[1], rule[2]));
    });

    const automationValue = Number(answer("automation"));
    if (Number.isFinite(automationValue)) {
      if (automationValue < 40) add("crm", 4, "Manual operations need automation.");
      else if (automationValue < 70) add("crm", 2, "Partially manual operations need cleaner workflows.");
      else add("crm", -1);
    }

    const modules = {
      marketing: moduleScores.marketing >= threshold,
      website: moduleScores.website >= threshold,
      crm: moduleScores.crm >= threshold,
      calls: moduleScores.calls >= threshold
    };

    if (!Object.values(modules).some(Boolean)) modules.crm = true;

    const topReasons = [...new Set(reasons)].slice(0, 2);
    return {
      title: packageTitleFor(modules),
      reason: topReasons.length
        ? `${topReasons.join(" ")} The selected package avoids modules that the quiz does not support.`
        : `The assessment points to ${scores?.bottleneck || "operations"} as the main signal. The package starts with the smallest useful operating layer.`,
      modules,
      moduleScores
    };
  }

  window.NEOQuizCalculatorLogic = {
    packageTitleFor,
    recommendationFromAnswers
  };
  window.__neoRecommendationFromAnswers = recommendationFromAnswers;
})(window);
