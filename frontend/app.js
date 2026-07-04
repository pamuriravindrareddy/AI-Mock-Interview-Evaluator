const defaultResume = `Prabhakar Kumar
Full Stack Developer

Skills: Java, Spring Boot, React, MySQL, REST APIs, Python, Machine Learning, AWS, Git.
Projects:
- AI Mock Interview Evaluator using resume-aware question generation and performance reports.
- E-commerce dashboard with JWT authentication, admin analytics, and payment flow.
Experience:
- Built role-based web applications with secure login, database design, and API integration.
Education:
- B.Tech Computer Science.
Certifications:
- Cloud fundamentals, Java programming.
Achievements:
- Delivered final-year project modules with clean UI and database-backed workflows.`;

const state = {
  activeView: "dashboard",
  setup: {
    role: "Java Developer",
    company: "Google",
    difficulty: "Adaptive AI",
    duration: 15,
    language: "English",
    mix: "Balanced"
  },
  currentQuestion: 0,
  answers: {},
  questions: [],
  timerSeconds: 15 * 60,
  trend: [64, 68, 71, 76, 82, 86],
  history: [
    ["Java Developer", "TCS", 74, "OOP and SQL", "Completed"],
    ["Full Stack Developer", "Infosys", 82, "React and APIs", "Completed"],
    ["AI Engineer", "Microsoft", 79, "ML fundamentals", "Reviewed"]
  ]
};

const questionTemplates = {
  Technical: [
    "Explain how you would design a secure REST API for the main project in your resume.",
    "Which database indexes would you add for interview history and report retrieval?",
    "How would you prevent duplicate questions for the same candidate?"
  ],
  Project: [
    "Walk me through the most complex module in your AI Mock Interview Evaluator project.",
    "What trade-offs did you make while choosing your frontend and backend architecture?"
  ],
  HR: [
    "Tell me about a time you improved after receiving technical feedback.",
    "Why are you interested in this company and role?"
  ],
  Coding: [
    "Write an approach to find the first non-repeating character in a string.",
    "How would you evaluate time and space complexity for a resume keyword matcher?"
  ],
  System: [
    "Design the high-level architecture for a scalable mock interview platform.",
    "How would you process voice, webcam, and answer evaluation events in near real time?"
  ]
};

const topics = [
  ["Java", 84],
  ["Spring Boot", 78],
  ["React", 81],
  ["System Design", 69],
  ["DSA", 72],
  ["Communication", 76]
];

const roadmap = [
  "Revise system design basics: queues, caching, database partitioning.",
  "Practice 5 DSA questions focused on strings, arrays, and hash maps.",
  "Prepare STAR-format answers for project ownership and conflict handling.",
  "Improve resume bullets with measurable impact and deployment details."
];

function $(selector) {
  return document.querySelector(selector);
}

function $all(selector) {
  return [...document.querySelectorAll(selector)];
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function switchView(viewId) {
  state.activeView = viewId;
  $all(".view").forEach((view) => view.classList.toggle("is-active", view.id === viewId));
  $all(".nav-item").forEach((item) => item.classList.toggle("is-active", item.dataset.view === viewId));
  $("#viewTitle").textContent = viewId[0].toUpperCase() + viewId.slice(1);
}

function renderTrend() {
  $("#trendChart").innerHTML = state.trend
    .map((score, index) => `
      <div class="bar">
        <div class="bar-fill" style="height:${score}%"></div>
        <span>S${index + 1}</span>
      </div>
    `)
    .join("");
}

function renderHistory() {
  $("#historyRows").innerHTML = state.history
    .map(([role, company, score, focus, status]) => `
      <tr>
        <td>${role}</td>
        <td>${company}</td>
        <td>${score}</td>
        <td>${focus}</td>
        <td><span class="pill">${status}</span></td>
      </tr>
    `)
    .join("");
}

function renderRoadmap() {
  $("#roadmapList").innerHTML = roadmap.map((item) => `<li>${item}</li>`).join("");
}

function extractResumeSignals(text) {
  const dictionary = ["Java", "Spring Boot", "React", "MySQL", "REST", "Python", "Machine Learning", "AWS", "Git", "JWT", "PDFBox"];
  const lower = text.toLowerCase();
  const skills = dictionary.filter((skill) => lower.includes(skill.toLowerCase()));
  const hasProjects = lower.includes("project");
  const hasMetrics = /\d+%|\d+\s?(users|requests|modules|apis|seconds|minutes)/i.test(text);
  const hasCertifications = lower.includes("certification") || lower.includes("certifications");
  const score = Math.min(96, 58 + skills.length * 4 + (hasProjects ? 8 : 0) + (hasMetrics ? 8 : 0) + (hasCertifications ? 6 : 0));

  return {
    score,
    skills: skills.length ? skills : ["Java", "React", "MySQL"],
    insights: [
      hasProjects ? "Projects are visible and can drive personalized technical questions." : "Add 2-3 project bullets with technologies and your ownership.",
      hasMetrics ? "Impact metrics are present, which strengthens recruiter screening." : "Add measurable outcomes such as latency, users, accuracy, or module count.",
      hasCertifications ? "Certifications are included for validation." : "Add relevant certifications or coursework if available.",
      "LinkedIn and GitHub validation can be connected in the backend phase."
    ]
  };
}

function renderResumeAnalysis() {
  const text = $("#resumeText").value || defaultResume;
  const analysis = extractResumeSignals(text);
  $("#resumeScore").textContent = analysis.score;
  $("#resumeScoreLabel").textContent = `Score ${analysis.score}`;
  $(".score-ring").style.setProperty("--score", analysis.score);
  $("#skillChips").innerHTML = analysis.skills.map((skill) => `<span class="chip">${skill}</span>`).join("");
  $("#resumeInsights").innerHTML = analysis.insights.map((item) => `<div class="insight">${item}</div>`).join("");
  $("#resumeStatus").textContent = analysis.score >= 75 ? "Ready" : "Needs work";
}

function generateQuestions() {
  const role = $("#roleSelect").value;
  const company = $("#companySelect").value;
  const mix = $("#mixSelect").value;
  const types = mix === "Coding heavy"
    ? ["Coding", "Technical", "Coding", "System", "HR"]
    : mix === "HR heavy"
      ? ["HR", "Project", "Technical", "HR", "System"]
      : ["Technical", "Project", "Coding", "System", "HR"];

  state.questions = types.map((type, index) => {
    const options = questionTemplates[type];
    const base = options[index % options.length];
    return {
      type,
      text: `${base} Frame your answer for a ${role} interview at ${company}.`,
      expected: type === "Coding" ? "Discuss algorithm, edge cases, complexity, and clean code." : "Use clear structure, examples from resume, and role-specific reasoning."
    };
  });

  state.currentQuestion = 0;
  state.answers = {};
  renderQuestionPlan();
  renderInterviewQuestion();
}

function renderQuestionPlan() {
  $("#questionPlanMeta").textContent = `${$("#difficultySelect").value} - ${$("#durationSelect").value} minutes`;
  $("#questionPlan").innerHTML = state.questions
    .map((question, index) => `
      <div class="question-item">
        <span class="pill">${question.type}</span>
        <strong>Question ${index + 1}</strong>
        <p>${question.text}</p>
      </div>
    `)
    .join("");
}

function renderInterviewQuestion() {
  if (!state.questions.length) generateQuestions();
  const question = state.questions[state.currentQuestion];
  $("#questionType").textContent = question.type;
  $("#currentQuestion").textContent = question.text;
  $("#answerInput").value = state.answers[state.currentQuestion] || "";
}

function renderSignals() {
  const signals = [
    ["Webcam", "Verified"],
    ["Microphone", $("#voiceToggle")?.checked === false ? "Off" : "Active"],
    ["Face detection", "Single face"],
    ["Tab switching", "0 events"],
    ["Filler words", "Moderate"],
    ["Speaking pace", "132 WPM"]
  ];
  $("#signalList").innerHTML = signals
    .map(([name, value]) => `<div class="signal-item"><span>${name}</span><strong>${value}</strong></div>`)
    .join("");
}

function saveCurrentAnswer() {
  state.answers[state.currentQuestion] = $("#answerInput").value.trim();
}

function scoreInterview() {
  const answered = Object.values(state.answers).filter(Boolean).length;
  const answerText = Object.values(state.answers).join(" ");
  const detailBonus = Math.min(12, Math.floor(answerText.length / 120));
  const technical = Math.min(96, 70 + answered * 3 + detailBonus);
  const communication = answerText.includes("first") || answerText.includes("second") ? 82 : 76;
  const coding = answerText.toLowerCase().includes("complexity") ? 86 : 80;
  const confidence = answered >= 4 ? 79 : 74;
  const overall = Math.round((technical + communication + coding + confidence) / 4);

  $("#latestScore").textContent = overall;
  $("#technicalScore").textContent = technical;
  $("#communicationScore").textContent = communication;
  $("#codingScore").textContent = coding;
  $("#confidenceScore").textContent = confidence;
  $("#overallReadiness").textContent = `${Math.min(98, overall + 3)}%`;
  $("#reportTitle").textContent = `${state.setup.role} at ${state.setup.company}`;
  $("#reportSummary").textContent = overall >= 82
    ? "Strong interview readiness with a few high-value refinement areas."
    : "Good foundation; more structured answers and deeper examples will improve the score.";
  $("#strengthList").innerHTML = [
    "Resume-aware examples were connected to role expectations.",
    "Technical answers covered implementation choices and trade-offs.",
    "Integrity signals stayed clean throughout the session."
  ].map((item) => `<div class="insight">${item}</div>`).join("");
  $("#weaknessList").innerHTML = [
    "Add clearer complexity analysis for coding questions.",
    "Use tighter STAR structure for behavioral answers.",
    "Include deployment, monitoring, and scaling details in project explanations."
  ].map((item) => `<div class="insight">${item}</div>`).join("");
}

function renderTopics() {
  $("#topicList").innerHTML = topics
    .map(([topic, score]) => `
      <div class="topic-item">
        <strong>${topic}</strong>
        <div class="track"><span style="width:${score}%"></span></div>
        <span>${score}</span>
      </div>
    `)
    .join("");
}

function renderRecruiter() {
  const candidates = [
    ["Prabhakar Kumar", "Full Stack Developer", 84, "Consider"],
    ["Ananya Rao", "Data Analyst", 78, "Consider"],
    ["Rohit Singh", "Java Developer", 69, "Hold"],
    ["Meera Iyer", "AI Engineer", 88, "Hire"]
  ];
  $("#candidateGrid").innerHTML = candidates
    .map(([name, role, score, recommendation]) => `
      <article class="candidate-card">
        <strong>${name}</strong>
        <span>${role}</span>
        <span>Interview score: ${score}</span>
        <span class="pill">${recommendation}</span>
      </article>
    `)
    .join("");
}

function renderAdmin() {
  const items = [
    "Role-based Java question set: 42 active questions",
    "Company pattern bank: Google, Amazon, Microsoft, TCS, Infosys, Accenture",
    "Duplicate replacement rule: enabled",
    "Adaptive follow-up generator: enabled",
    "PDF report template: active"
  ];
  $("#adminQuestionBank").innerHTML = items.map((item) => `<div class="admin-item">${item}</div>`).join("");
}

function updateTimerDisplay() {
  const minutes = String(Math.floor(state.timerSeconds / 60)).padStart(2, "0");
  const seconds = String(state.timerSeconds % 60).padStart(2, "0");
  $("#timer").textContent = `${minutes}:${seconds}`;
}

function downloadReport() {
  const report = [
    "AI Mock Interview Evaluator Report",
    `Role: ${state.setup.role}`,
    `Company: ${state.setup.company}`,
    `Technical: ${$("#technicalScore").textContent}`,
    `Communication: ${$("#communicationScore").textContent}`,
    `Coding: ${$("#codingScore").textContent}`,
    `Confidence: ${$("#confidenceScore").textContent}`,
    "",
    "Recommendations:",
    "- Practice complexity analysis.",
    "- Use STAR for behavioral answers.",
    "- Add scaling details to project explanations."
  ].join("\n");
  const blob = new Blob([report], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "mock-interview-report.txt";
  link.click();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  $all(".nav-item").forEach((item) => item.addEventListener("click", () => switchView(item.dataset.view)));
  $all("[data-jump]").forEach((item) => item.addEventListener("click", () => switchView(item.dataset.jump)));

  $("#resetBtn").addEventListener("click", () => {
    $("#resumeText").value = defaultResume;
    state.timerSeconds = state.setup.duration * 60;
    generateQuestions();
    renderResumeAnalysis();
    updateTimerDisplay();
    showToast("Demo state reset");
  });

  $("#resumeFile").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (file.type === "text/plain" || file.name.toLowerCase().endsWith(".txt")) {
      $("#resumeText").value = await file.text();
      renderResumeAnalysis();
      showToast("Resume text loaded");
    } else {
      showToast("PDF upload captured. Paste extracted text for local analysis.");
    }
  });

  $("#analyzeResumeBtn").addEventListener("click", () => {
    renderResumeAnalysis();
    showToast("Resume analyzed");
  });

  $("#setupForm").addEventListener("submit", (event) => {
    event.preventDefault();
    state.setup = {
      role: $("#roleSelect").value,
      company: $("#companySelect").value,
      difficulty: $("#difficultySelect").value,
      duration: Number($("#durationSelect").value),
      language: $("#languageSelect").value,
      mix: $("#mixSelect").value
    };
    state.timerSeconds = state.setup.duration * 60;
    generateQuestions();
    updateTimerDisplay();
    showToast("Interview generated");
    switchView("interview");
  });

  $("#saveAnswerBtn").addEventListener("click", () => {
    saveCurrentAnswer();
    showToast("Answer saved");
  });

  $("#nextQuestionBtn").addEventListener("click", () => {
    saveCurrentAnswer();
    state.currentQuestion = Math.min(state.questions.length - 1, state.currentQuestion + 1);
    renderInterviewQuestion();
  });

  $("#prevQuestionBtn").addEventListener("click", () => {
    saveCurrentAnswer();
    state.currentQuestion = Math.max(0, state.currentQuestion - 1);
    renderInterviewQuestion();
  });

  $("#finishInterviewBtn").addEventListener("click", () => {
    saveCurrentAnswer();
    scoreInterview();
    showToast("Interview evaluated");
    switchView("report");
  });

  $("#downloadReportBtn").addEventListener("click", downloadReport);
}

function startTimer() {
  window.setInterval(() => {
    if (state.activeView !== "interview" || state.timerSeconds <= 0) return;
    state.timerSeconds -= 1;
    updateTimerDisplay();
  }, 1000);
}

function init() {
  $("#resumeText").value = defaultResume;
  bindEvents();
  renderTrend();
  renderHistory();
  renderRoadmap();
  renderResumeAnalysis();
  generateQuestions();
  renderSignals();
  renderTopics();
  renderRecruiter();
  renderAdmin();
  scoreInterview();
  updateTimerDisplay();
  startTimer();
}

init();
