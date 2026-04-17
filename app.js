const STORAGE_KEY = "llm-question-center-v4";
const ALL_CATEGORY_LABEL = "全部";
const DEFAULT_TEST_SIZE = 100;

const BANK_LIBRARY = resolveBankLibrary();
const BANK_MAP = new Map(BANK_LIBRARY.map((bank) => [bank.id, bank]));
const FALLBACK_BANK_ID = BANK_LIBRARY[0]?.id ?? null;

const uiState = {
  view: "practice",
  pool: "all",
  order: "sequential",
  category: ALL_CATEGORY_LABEL,
  keyword: "",
  currentQuestionId: null,
  revealed: false,
  test: createEmptyTestState(),
};

let store = loadStore();

const elements = {
  viewNav: document.getElementById("view-nav"),
  sideViewNav: document.getElementById("side-view-nav"),
  activeBankPill: document.getElementById("active-bank-pill"),
  questionTotalPill: document.getElementById("question-total-pill"),
  bankSummary: document.getElementById("bank-summary"),
  practicePoolPanel: document.getElementById("practice-pool-panel"),
  leftTipText: document.getElementById("left-tip-text"),
  pageKicker: document.getElementById("page-kicker"),
  pageTitle: document.getElementById("page-title"),
  heroTitle: document.getElementById("hero-title"),
  libraryView: document.getElementById("library-view"),
  workbenchView: document.getElementById("workbench-view"),
  bankGrid: document.getElementById("bank-grid"),
  poolMode: document.getElementById("pool-mode"),
  orderMode: document.getElementById("order-mode"),
  categoryFilter: document.getElementById("category-filter"),
  keywordFilter: document.getElementById("keyword-filter"),
  statGrid: document.getElementById("stat-grid"),
  questionMap: document.getElementById("question-map"),
  questionCountPill: document.getElementById("question-count-pill"),
  questionKicker: document.getElementById("question-kicker"),
  questionText: document.getElementById("question-text"),
  questionCategory: document.getElementById("question-category"),
  questionDifficulty: document.getElementById("question-difficulty"),
  questionModePill: document.getElementById("question-mode-pill"),
  optionList: document.getElementById("option-list"),
  feedbackCard: document.getElementById("feedback-card"),
  testResultCard: document.getElementById("test-result-card"),
  testBanner: document.getElementById("test-banner"),
  studyModeBanner: document.getElementById("study-mode-banner"),
  prevQuestion: document.getElementById("prev-question"),
  nextQuestion: document.getElementById("next-question"),
  submitAnswer: document.getElementById("submit-answer"),
  revealAnswer: document.getElementById("reveal-answer"),
  clearMistakes: document.getElementById("clear-mistakes"),
  resetHistory: document.getElementById("reset-history"),
  topicPanelTitle: document.getElementById("topic-panel-title"),
  topicTitle: document.getElementById("topic-title"),
  topicCopy: document.getElementById("topic-copy"),
  answerCardTitle: document.getElementById("answer-card-title"),
  practiceSettings: document.getElementById("practice-settings"),
  testSettings: document.getElementById("test-settings"),
  studyModeToggle: document.getElementById("study-mode-toggle"),
  studyModeState: document.getElementById("study-mode-state"),
  testSizeLabel: document.getElementById("test-size-label"),
  testStateLabel: document.getElementById("test-state-label"),
  testSummary: document.getElementById("test-summary"),
  startTest: document.getElementById("start-test"),
  submitTest: document.getElementById("submit-test"),
  restartTest: document.getElementById("restart-test"),
};

initializeViewPreference();
boot();

function initializeViewPreference() {
  const lastView = store.settings?.lastView;
  if (["library", "practice", "test"].includes(lastView)) {
    uiState.view = lastView;
  } else {
    uiState.view = FALLBACK_BANK_ID ? "practice" : "library";
  }
}

function boot() {
  ensureBankSelection();
  bindEvents();
  refreshView(true);
}

function resolveBankLibrary() {
  const multiBankSource = Array.isArray(globalThis.QUESTION_BANKS)
    ? globalThis.QUESTION_BANKS
    : Array.isArray(globalThis.BANK_LIBRARY)
      ? globalThis.BANK_LIBRARY
      : null;

  const source = multiBankSource || [
    {
      id: "llm-core",
      title: "大模型",
      subtitle: "基础原理、RAG、智能体、部署与落地",
      description: "当前收录大模型相关选择题，可用于刷题、背题和自测。",
      questions: Array.isArray(globalThis.QUESTION_BANK) ? globalThis.QUESTION_BANK : [],
      categoryOrder: Array.isArray(globalThis.CATEGORY_ORDER) ? globalThis.CATEGORY_ORDER : [],
      categoryMeta: globalThis.CATEGORY_META || {},
    },
  ];

  return source
    .map((bank, index) => normalizeBank(bank, index))
    .filter((bank) => bank.questions.length > 0);
}

function normalizeBank(rawBank, index) {
  const questions = Array.isArray(rawBank.questions)
    ? rawBank.questions
    : Array.isArray(rawBank.items)
      ? rawBank.items
      : [];

  const preferredOrder = Array.isArray(rawBank.categoryOrder)
    ? rawBank.categoryOrder
    : Array.isArray(globalThis.CATEGORY_ORDER)
      ? globalThis.CATEGORY_ORDER
      : [];

  const categoryOrder = deriveCategoryOrder(questions, preferredOrder);

  return {
    id: rawBank.id || `bank-${index + 1}`,
    title: rawBank.title || rawBank.name || `题库 ${index + 1}`,
    subtitle: rawBank.subtitle || `${questions.length} 题`,
    description: rawBank.description || "可继续追加新的题库内容。",
    categoryOrder,
    categoryMeta: rawBank.categoryMeta || globalThis.CATEGORY_META || {},
    questions,
    questionIndex: new Map(questions.map((question) => [question.id, question])),
  };
}

function deriveCategoryOrder(questions, preferredOrder) {
  const result = [];
  const seen = new Set();

  preferredOrder.forEach((category) => {
    if (questions.some((question) => question.category === category)) {
      result.push(category);
      seen.add(category);
    }
  });

  questions.forEach((question) => {
    if (!seen.has(question.category)) {
      seen.add(question.category);
      result.push(question.category);
    }
  });

  return result;
}

function defaultProgress() {
  return {
    history: {},
    drafts: {},
    mistakeBook: [],
    randomSeed: Date.now(),
    lastTestResult: null,
  };
}

function defaultStore() {
  return {
    currentBankId: FALLBACK_BANK_ID,
    banks: {},
    settings: {
      studyMode: false,
      lastView: FALLBACK_BANK_ID ? "practice" : "library",
    },
  };
}

function createEmptyTestState() {
  return {
    active: false,
    submitted: false,
    questionIds: [],
    answers: {},
    currentQuestionId: null,
    result: null,
  };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || findLegacyStore();
    if (!raw) return defaultStore();
    const parsed = JSON.parse(raw);
    return migrateStore(parsed);
  } catch {
    return defaultStore();
  }
}

function migrateStore(parsed) {
  const base = defaultStore();

  if (parsed && parsed.banks && typeof parsed.banks === "object" && !Array.isArray(parsed.banks)) {
    const banks = {};
    BANK_LIBRARY.forEach((bank) => {
      banks[bank.id] = normalizeProgress(parsed.banks[bank.id]);
    });

    return {
      ...base,
      ...parsed,
      currentBankId: BANK_MAP.has(parsed.currentBankId) ? parsed.currentBankId : base.currentBankId,
      banks,
      settings: {
        ...base.settings,
        ...(parsed.settings || {}),
      },
    };
  }

  const migrated = {
    ...base,
    settings: {
      ...base.settings,
      ...(parsed?.settings || {}),
    },
  };

  if (FALLBACK_BANK_ID) {
    migrated.banks[FALLBACK_BANK_ID] = {
      ...defaultProgress(),
      history: parsed?.history || {},
      drafts: parsed?.drafts || {},
      mistakeBook: Array.isArray(parsed?.mistakeBook) ? parsed.mistakeBook : [],
      randomSeed: parsed?.randomSeed || Date.now(),
      lastTestResult: null,
    };
  }

  if (BANK_MAP.has(parsed?.currentBankId)) {
    migrated.currentBankId = parsed.currentBankId;
  }

  return migrated;
}

function normalizeProgress(source) {
  const raw = source || {};
  return {
    ...defaultProgress(),
    ...raw,
    history: raw.history || {},
    drafts: raw.drafts || {},
    mistakeBook: Array.isArray(raw.mistakeBook) ? raw.mistakeBook : [],
    lastTestResult: raw.lastTestResult || null,
  };
}

function findLegacyStore() {
  if (!globalThis.localStorage || typeof localStorage.length !== "number") {
    return null;
  }

  const legacyKeys = ["llm-question-center-v3", "llm-quiz-lab-v2"];

  for (const key of legacyKeys) {
    const value = localStorage.getItem(key);
    if (value) return value;
  }

  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (key && key.endsWith("-llm-quiz-v1")) {
      return localStorage.getItem(key);
    }
  }

  return null;
}

function persistStore() {
  store.settings.lastView = uiState.view;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function ensureBankSelection() {
  if (!FALLBACK_BANK_ID) return;

  if (!BANK_MAP.has(store.currentBankId)) {
    store.currentBankId = FALLBACK_BANK_ID;
  }

  getBankProgress(store.currentBankId);
}

function getActiveBank() {
  return BANK_MAP.get(store.currentBankId) || null;
}

function getBankProgress(bankId = store.currentBankId) {
  if (!bankId) {
    return defaultProgress();
  }

  if (!store.banks[bankId]) {
    store.banks[bankId] = defaultProgress();
  }

  return store.banks[bankId];
}

function bindEvents() {
  document.addEventListener("keydown", handleGlobalKeydown);
  bindViewNavigation(elements.viewNav);
  bindViewNavigation(elements.sideViewNav);

  elements.bankGrid?.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-bank-id]");
    if (!button) return;
    selectBank(button.dataset.bankId, "practice");
  });

  elements.poolMode?.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-pool]");
    if (!button) return;
    uiState.pool = button.dataset.pool;
    refreshView(true);
  });

  elements.orderMode?.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-order]");
    if (!button) return;

    uiState.order = button.dataset.order;
    if (uiState.order === "random") {
      const progress = getBankProgress();
      progress.randomSeed = Date.now();
      persistStore();
    }

    refreshView(true);
  });

  elements.categoryFilter?.addEventListener("change", (event) => {
    uiState.category = event.target.value;
    refreshView(true);
  });

  elements.keywordFilter?.addEventListener("input", (event) => {
    uiState.keyword = event.target.value.trim();
    refreshView(true);
  });

  elements.studyModeToggle?.addEventListener("click", () => {
    store.settings.studyMode = !store.settings.studyMode;
    uiState.revealed = false;
    persistStore();
    refreshView(false);
  });

  elements.prevQuestion?.addEventListener("click", () => shiftQuestion(-1));
  elements.nextQuestion?.addEventListener("click", () => shiftQuestion(1));
  elements.submitAnswer?.addEventListener("click", submitAnswer);
  elements.revealAnswer?.addEventListener("click", revealAnswer);

  elements.clearMistakes?.addEventListener("click", () => {
    const progress = getBankProgress();
    if (!progress.mistakeBook.length) return;
    if (!window.confirm("确定清空当前题库的错题集吗？")) return;
    progress.mistakeBook = [];
    persistStore();
    refreshView(true);
  });

  elements.resetHistory?.addEventListener("click", () => {
    const bank = getActiveBank();
    if (!bank) return;
    if (!window.confirm(`这会清空“${bank.title}”的作答记录、草稿和错题集，继续吗？`)) return;
    store.banks[bank.id] = defaultProgress();
    uiState.revealed = false;
    uiState.currentQuestionId = null;
    uiState.test = createEmptyTestState();
    persistStore();
    refreshView(true);
  });

  elements.startTest?.addEventListener("click", startTest);
  elements.submitTest?.addEventListener("click", submitTest);
  elements.restartTest?.addEventListener("click", restartTest);
}

function bindViewNavigation(container) {
  container?.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-view]");
    if (!button) return;
    setView(button.dataset.view);
  });
}

function handleGlobalKeydown(event) {
  if (event.defaultPrevented || uiState.view === "library") return;

  const activeTag = document.activeElement?.tagName;
  const isTypingField = ["INPUT", "TEXTAREA", "SELECT"].includes(activeTag);
  if (isTypingField) return;

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    shiftQuestion(-1);
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    shiftQuestion(1);
  }
}

function setView(view) {
  if (!["library", "practice", "test"].includes(view)) return;

  if ((view === "practice" || view === "test") && !getActiveBank()) {
    uiState.view = "library";
  } else {
    uiState.view = view;
  }

  persistStore();
  refreshView(false);
}

function selectBank(bankId, targetView = "practice") {
  if (!BANK_MAP.has(bankId)) return;

  store.currentBankId = bankId;
  uiState.view = targetView;
  uiState.category = ALL_CATEGORY_LABEL;
  uiState.keyword = "";
  uiState.pool = "all";
  uiState.currentQuestionId = null;
  uiState.revealed = false;
  uiState.test = createEmptyTestState();

  persistStore();
  refreshView(true);
}

function refreshView(resetPosition = false) {
  ensureBankSelection();
  renderCategoryOptions();
  renderShell();

  if (uiState.view === "library") {
    renderLibraryView();
    return;
  }

  if (uiState.view === "test") {
    syncTestCurrentQuestion(resetPosition);
    return;
  }

  syncPracticeCurrentQuestion(resetPosition);
}

function renderShell() {
  const bank = getActiveBank();
  const isPracticeView = uiState.view === "practice";
  const isTestView = uiState.view === "test";
  const testSize = bank ? Math.min(DEFAULT_TEST_SIZE, bank.questions.length) : 0;

  toggleButtonGroup(elements.viewNav, "data-view", uiState.view);
  toggleButtonGroup(elements.sideViewNav, "data-view", uiState.view);
  toggleButtonGroup(elements.poolMode, "data-pool", uiState.pool);
  toggleButtonGroup(elements.orderMode, "data-order", uiState.order);

  elements.libraryView?.classList.toggle("hidden", uiState.view !== "library");
  elements.workbenchView?.classList.toggle("hidden", uiState.view === "library");
  elements.practicePoolPanel?.classList.toggle("hidden", !isPracticeView);
  elements.practiceSettings?.classList.toggle("hidden", !isPracticeView);
  elements.testSettings?.classList.toggle("hidden", !isTestView);

  if (elements.activeBankPill) {
    elements.activeBankPill.textContent = bank ? bank.title : "未选择题库";
  }

  if (elements.questionTotalPill) {
    elements.questionTotalPill.textContent = bank ? `${bank.questions.length} 题` : "0 题";
  }

  if (elements.pageKicker && elements.pageTitle && elements.heroTitle) {
    if (uiState.view === "library") {
      elements.pageKicker.textContent = "练习";
      elements.pageTitle.textContent = "题库练习";
      elements.heroTitle.textContent = "先选题库，再进入刷题中心开始练习。后续新增题库也会继续挂在这里。";
    } else if (uiState.view === "test") {
      elements.pageKicker.textContent = "自测";
      elements.pageTitle.textContent = bank ? `${bank.title} · 自测模式` : "自测模式";
      elements.heroTitle.textContent = uiState.test.submitted && uiState.test.result
        ? `本次得分 ${uiState.test.result.score} 分，评级 ${uiState.test.result.level}。`
        : `从当前题库随机抽取 ${testSize} 题，交卷后统一评分。`;
    } else {
      elements.pageKicker.textContent = "刷题";
      elements.pageTitle.textContent = bank ? `${bank.title} · 刷题中心` : "刷题中心";
      elements.heroTitle.textContent = bank
        ? bank.description
        : "选择题库后开始练习。";
    }
  }

  if (elements.leftTipText) {
    elements.leftTipText.textContent = uiState.view === "library"
      ? "题库列表会逐步扩展。点击任意题库卡片，直接进入对应刷题中心。"
      : isTestView
        ? "自测模式会随机抽题。作答过程只暂存答案，交卷后才统一判分和展示解析。"
        : "刷题中心支持顺序 / 随机、错题集、未做题和背题模式。方向键左右可切换上一题和下一题。";
  }

  if (elements.topicPanelTitle) {
    elements.topicPanelTitle.textContent = isTestView ? "当前自测" : "当前练习";
  }

  if (elements.topicTitle) {
    elements.topicTitle.textContent = bank ? bank.title : "未选择题库";
  }

  if (elements.topicCopy) {
    elements.topicCopy.textContent = !bank
      ? "先去题库练习里选择一个题库。"
      : isTestView
        ? `当前题库会随机抽取 ${testSize} 题，交卷后按百分制评分并给出等级。`
        : `当前题库共 ${bank.questions.length} 题，支持刷题、背题、错题回看和随机练习。`;
  }

  if (elements.answerCardTitle) {
    elements.answerCardTitle.textContent = isTestView ? "自测进度" : "答题卡";
  }

  renderBankSummary(bank);
  renderTestSidebar(bank, testSize);
}

function renderBankSummary(bank) {
  if (!elements.bankSummary) return;

  if (!bank) {
    elements.bankSummary.innerHTML = '<div class="bank-summary-empty">当前没有可用题库。</div>';
    return;
  }

  const tags = bank.categoryOrder
    .slice(0, 6)
    .map((category) => `<span class="bank-tag">${escapeHtml(category)}</span>`)
    .join("");

  elements.bankSummary.innerHTML = `
    <div class="bank-summary-title">${escapeHtml(bank.title)}</div>
    <div class="bank-summary-subtitle">${escapeHtml(bank.subtitle)}</div>
    <div class="bank-metrics">
      <span class="metric-pill">${bank.questions.length} 题</span>
      <span class="metric-pill">${bank.categoryOrder.length} 个模块</span>
    </div>
    <div class="bank-tags">${tags}</div>
  `;
}

function renderTestSidebar(bank, testSize) {
  if (!elements.testSizeLabel || !elements.testStateLabel || !elements.testSummary) return;

  elements.testSizeLabel.textContent = `${testSize} 题`;

  const progress = getBankProgress();
  const lastResult = progress.lastTestResult;

  if (!bank) {
    elements.testStateLabel.textContent = "未选择";
    elements.testSummary.textContent = "先去题库练习中选择一个题库。";
    elements.startTest.disabled = true;
    elements.submitTest.disabled = true;
    elements.restartTest.disabled = true;
    return;
  }

  if (!uiState.test.active) {
    elements.testStateLabel.textContent = "未开始";
    elements.testSummary.textContent = lastResult
      ? `上次成绩 ${lastResult.score} 分，评级 ${lastResult.level}。可以重新抽题再测一次。`
      : `从“${bank.title}”中随机抽取 ${testSize} 题，交卷后统一判分。`;
    elements.startTest.disabled = false;
    elements.startTest.textContent = "开始自测";
    elements.submitTest.disabled = true;
    elements.restartTest.disabled = false;
    return;
  }

  if (!uiState.test.submitted) {
    const answeredCount = countAnsweredQuestions(uiState.test.answers);
    elements.testStateLabel.textContent = "进行中";
    elements.testSummary.textContent = `已暂存 ${answeredCount} / ${uiState.test.questionIds.length} 题答案，可随时交卷。`;
    elements.startTest.disabled = true;
    elements.startTest.textContent = "自测进行中";
    elements.submitTest.disabled = false;
    elements.restartTest.disabled = false;
    return;
  }

  elements.testStateLabel.textContent = "已交卷";
  elements.testSummary.textContent = `本次得分 ${uiState.test.result.score} 分，评级 ${uiState.test.result.level}。可以重新抽题再测一次。`;
  elements.startTest.disabled = true;
  elements.startTest.textContent = "已交卷";
  elements.submitTest.disabled = true;
  elements.restartTest.disabled = false;
}

function renderCategoryOptions() {
  if (!elements.categoryFilter) return;

  const bank = getActiveBank();
  const options = [ALL_CATEGORY_LABEL, ...(bank?.categoryOrder || [])];

  if (!options.includes(uiState.category)) {
    uiState.category = ALL_CATEGORY_LABEL;
  }

  elements.categoryFilter.innerHTML = options
    .map((option) => `<option value="${option}">${option}</option>`)
    .join("");
  elements.categoryFilter.value = uiState.category;

  if (elements.keywordFilter) {
    elements.keywordFilter.value = uiState.keyword;
  }
}

function renderLibraryView() {
  if (!elements.bankGrid) return;

  if (!BANK_LIBRARY.length) {
    elements.bankGrid.innerHTML = `
      <div class="panel left-panel">
        <div class="panel-head"><h2>暂无题库</h2></div>
        <p class="left-tip">当前还没有可用题库，后续可以继续追加新的题库数据。</p>
      </div>
    `;
    return;
  }

  elements.bankGrid.innerHTML = BANK_LIBRARY
    .map((bank, index) => {
      const tags = bank.categoryOrder
        .slice(0, 5)
        .map((category) => `<span class="bank-tag">${escapeHtml(category)}</span>`)
        .join("");

      return `
        <button type="button" class="bank-card ${bank.id === store.currentBankId ? "current" : ""}" data-bank-id="${bank.id}">
          <span class="bank-card-kicker">题库 ${String(index + 1).padStart(2, "0")}</span>
          <span class="bank-card-title">${escapeHtml(bank.title)}</span>
          <span class="bank-card-subtitle">${escapeHtml(bank.subtitle)}</span>
          <p class="bank-card-copy">${escapeHtml(bank.description)}</p>
          <div class="bank-tags">${tags}</div>
          <div class="bank-card-footer">
            <span>${bank.questions.length} 题</span>
            <span>点击进入刷题中心</span>
          </div>
        </button>
      `;
    })
    .join("");
}

function filteredPracticeQuestions() {
  const bank = getActiveBank();
  if (!bank) return [];

  const progress = getBankProgress();
  let result = [...bank.questions];

  if (uiState.category !== ALL_CATEGORY_LABEL) {
    result = result.filter((question) => question.category === uiState.category);
  }

  if (uiState.keyword) {
    const keyword = uiState.keyword.toLowerCase();
    result = result.filter((question) => {
      const haystack = [
        question.question,
        question.category,
        question.explanation,
        ...question.options.map((option) => option.text),
      ].join(" ").toLowerCase();
      return haystack.includes(keyword);
    });
  }

  if (uiState.pool === "mistakes") {
    const mistakes = new Set(progress.mistakeBook);
    result = result.filter((question) => mistakes.has(question.id));
  }

  if (uiState.pool === "unseen") {
    result = result.filter((question) => !getHistory(progress, question.id).attempts);
  }

  if (uiState.order === "random") {
    return seededShuffle(result, progress.randomSeed);
  }

  return result;
}

function syncPracticeCurrentQuestion(resetPosition = false) {
  const pool = filteredPracticeQuestions();
  const studyMode = isStudyMode();

  if (!pool.length) {
    uiState.currentQuestionId = null;
    uiState.revealed = false;
    renderEmptyWorkbench({
      kicker: "当前没有可展示题目",
      text: "当前筛选条件下没有题目。",
      category: "无结果",
      difficulty: "请调整筛选条件",
      feedbackTitle: "没有可展示题目",
      feedbackCopy: "你可以切回“全部题”、清空关键词，或返回题库练习切换题库。",
    });
    renderPracticeStats(pool);
    renderPracticeMap(pool);
    renderPracticeModeControls(studyMode);
    renderStudyBanner(studyMode ? "背题模式已开启：会直接标绿正确答案并展开解析，不写入作答记录。" : "");
    renderTestBanner("");
    renderResultCard(null);
    return;
  }

  if (
    resetPosition ||
    !uiState.currentQuestionId ||
    !pool.some((question) => question.id === uiState.currentQuestionId)
  ) {
    uiState.currentQuestionId = pool[0].id;
    uiState.revealed = studyMode;
  } else {
    uiState.revealed = studyMode ? true : hasPracticeRevealedState(uiState.currentQuestionId);
  }

  renderPracticeQuestion(pool);
  renderPracticeStats(pool);
  renderPracticeMap(pool);
  renderResultCard(null);
}

function renderPracticeQuestion(pool) {
  const bank = getActiveBank();
  const progress = getBankProgress();
  const studyMode = isStudyMode();
  const index = pool.findIndex((question) => question.id === uiState.currentQuestionId);
  const question = pool[index];
  const history = getHistory(progress, question.id);
  const selected = getSelection(progress.drafts[question.id]);

  elements.questionCountPill.textContent = `${index + 1} / ${pool.length}`;
  elements.questionKicker.textContent = `第 ${index + 1} 题 · ${question.meta}`;
  elements.questionText.textContent = question.question;
  elements.questionCategory.textContent = question.category;
  elements.questionDifficulty.textContent = `${question.kind === "multiple" ? "多选题" : "单选题"} · ${question.difficulty}`;
  elements.questionModePill.textContent = studyMode ? "背题模式" : "刷题模式";

  if (elements.heroTitle) {
    elements.heroTitle.textContent = studyMode
      ? "背题模式会直接标绿正确答案并展开解析，适合先过一遍考点。"
      : (bank?.categoryMeta?.[question.category]?.headline || bank?.description || "按题目逐题练习。");
  }

  renderStudyBanner(studyMode ? "背题模式已开启：会直接标绿正确答案并展开解析，不写入作答记录。" : "");
  renderTestBanner("");
  renderOptions(question, selected, {
    revealed: uiState.revealed || studyMode,
    interactive: !(uiState.revealed || studyMode),
  });
  renderPracticeModeControls(studyMode);
  renderPracticeFeedback(question, history, selected);
}

function renderPracticeFeedback(question, history, selected) {
  if (!elements.feedbackCard) return;
  const studyMode = isStudyMode();

  if (!uiState.revealed && !studyMode) {
    hideFeedback();
    return;
  }

  const answerLabel = question.answer.join("");
  const isCorrect = studyMode ? true : sameAnswers(selected, question.answer);
  const judged = history.lastOutcome && sameAnswers(history.lastSelected || [], selected);
  const title = studyMode
    ? "背题模式"
    : judged
      ? (isCorrect ? "回答正确" : "回答错误")
      : "答案解析";

  elements.feedbackCard.className = `feedback-card ${studyMode || isCorrect ? "correct" : "wrong"}`;
  elements.feedbackCard.innerHTML = `
    <h3>${title}</h3>
    <p><strong>正确答案：</strong>${answerLabel}</p>
    <p>${escapeHtml(question.explanation).replace(/\n/g, "<br>")}</p>
    ${studyMode
      ? '<p class="feedback-note">当前为只读浏览，不会写入作答记录或错题集。</p>'
      : history.wrong
        ? `<p class="feedback-note">累计答错 ${history.wrong} 次，当前错题集共 ${getBankProgress().mistakeBook.length} 题。</p>`
        : ""}
  `;
}

function renderPracticeStats(pool) {
  if (!elements.statGrid) return;

  const bank = getActiveBank();
  const progress = getBankProgress();
  const histories = (bank?.questions || []).map((question) => getHistory(progress, question.id));
  const answered = histories.filter((item) => item.attempts > 0).length;
  const correct = histories.reduce((sum, item) => sum + item.correct, 0);
  const wrong = histories.reduce((sum, item) => sum + item.wrong, 0);
  const unanswered = (bank?.questions.length || 0) - answered;
  const accuracy = correct + wrong ? `${Math.round((correct / (correct + wrong)) * 100)}%` : "0%";

  renderStats([
    ["已答", answered],
    ["答对", correct],
    ["答错", wrong],
    ["未答", unanswered],
    ["正确率", accuracy],
    ["当前池", pool.length],
  ]);
}

function renderPracticeMap(pool) {
  if (!elements.questionMap) return;

  const progress = getBankProgress();
  elements.questionMap.innerHTML = pool
    .map((question, index) => {
      const history = getHistory(progress, question.id);
      const classNames = [
        "question-chip",
        question.id === uiState.currentQuestionId ? "current" : "",
        history.lastOutcome === "correct" ? "correct" : "",
        history.lastOutcome === "wrong" ? "wrong" : "",
      ].filter(Boolean).join(" ");

      return `<button type="button" class="${classNames}" data-id="${question.id}" title="第 ${index + 1} 题">${index + 1}</button>`;
    })
    .join("");

  bindMapJump("practice");
}

function syncTestCurrentQuestion(resetPosition = false) {
  const bank = getActiveBank();

  if (!bank) {
    renderTestIdleState("当前没有可用题库。");
    renderTestStats([]);
    renderTestMap([]);
    renderTestModeControls();
    renderResultCard(null);
    return;
  }

  if (!uiState.test.active) {
    renderTestIdleState(`点击右侧“开始自测”，系统会从“${bank.title}”中随机抽取 ${Math.min(DEFAULT_TEST_SIZE, bank.questions.length)} 题。`);
    renderTestStats([]);
    renderTestMap([]);
    renderTestModeControls();
    renderResultCard(null);
    return;
  }

  const pool = getTestQuestions();
  if (!pool.length) {
    renderTestIdleState("当前自测没有抽取到题目，请重新开始。");
    renderTestStats([]);
    renderTestMap([]);
    renderTestModeControls();
    renderResultCard(null);
    return;
  }

  if (
    resetPosition ||
    !uiState.test.currentQuestionId ||
    !pool.some((question) => question.id === uiState.test.currentQuestionId)
  ) {
    uiState.test.currentQuestionId = pool[0].id;
  }

  renderTestQuestion(pool);
  renderTestStats(pool);
  renderTestMap(pool);
  renderTestModeControls();
  renderResultCard(uiState.test.submitted ? uiState.test.result : null);
}

function renderTestQuestion(pool) {
  const index = pool.findIndex((question) => question.id === uiState.test.currentQuestionId);
  const question = pool[index];
  const selected = getSelection(uiState.test.answers[question.id]);

  elements.questionCountPill.textContent = `${index + 1} / ${pool.length}`;
  elements.questionKicker.textContent = uiState.test.submitted
    ? `自测第 ${index + 1} 题 · 已交卷`
    : `自测第 ${index + 1} 题 · 交卷前不判分`;
  elements.questionText.textContent = question.question;
  elements.questionCategory.textContent = question.category;
  elements.questionDifficulty.textContent = `${question.kind === "multiple" ? "多选题" : "单选题"} · ${question.difficulty}`;
  elements.questionModePill.textContent = uiState.test.submitted ? "自测已交卷" : "自测进行中";

  renderStudyBanner("");
  renderTestBanner(
    uiState.test.submitted
      ? `已交卷：本次得分 ${uiState.test.result.score} 分，评级 ${uiState.test.result.level}。`
      : "当前为自测模式：答案会自动暂存，交卷后统一判分并展开解析。"
  );

  renderOptions(question, selected, {
    revealed: uiState.test.submitted,
    interactive: !uiState.test.submitted,
  });
  renderTestFeedback(question, selected);
}

function renderTestFeedback(question, selected) {
  if (!elements.feedbackCard) return;

  if (!uiState.test.submitted) {
    hideFeedback();
    return;
  }

  const isCorrect = sameAnswers(selected, question.answer);
  const statusTitle = selected.length ? (isCorrect ? "本题答对" : "本题答错") : "本题未作答";

  elements.feedbackCard.className = `feedback-card ${isCorrect ? "correct" : "wrong"}`;
  elements.feedbackCard.innerHTML = `
    <h3>${statusTitle}</h3>
    <p><strong>正确答案：</strong>${question.answer.join("")}</p>
    <p>${escapeHtml(question.explanation).replace(/\n/g, "<br>")}</p>
  `;
}

function renderTestStats(pool) {
  if (!elements.statGrid) return;

  if (!uiState.test.active || !pool.length) {
    renderStats([
      ["已答", 0],
      ["未答", 0],
      ["总题量", 0],
      ["状态", "未开始"],
      ["得分", "--"],
      ["评级", "--"],
    ]);
    return;
  }

  const answered = countAnsweredQuestions(uiState.test.answers);
  const unanswered = pool.length - answered;

  if (!uiState.test.submitted) {
    renderStats([
      ["已答", answered],
      ["未答", unanswered],
      ["当前题", pool.findIndex((question) => question.id === uiState.test.currentQuestionId) + 1],
      ["总题量", pool.length],
      ["状态", "进行中"],
      ["得分", "--"],
    ]);
    return;
  }

  const result = uiState.test.result;
  renderStats([
    ["得分", `${result.score} 分`],
    ["答对", result.correct],
    ["答错", result.wrong],
    ["未答", result.unanswered],
    ["评级", result.level],
    ["正确率", `${result.score}%`],
  ]);
}

function renderTestMap(pool) {
  if (!elements.questionMap) return;

  elements.questionMap.innerHTML = pool
    .map((question, index) => {
      const selected = getSelection(uiState.test.answers[question.id]);
      const classNames = [
        "question-chip",
        question.id === uiState.test.currentQuestionId ? "current" : "",
        !uiState.test.submitted && selected.length ? "answered" : "",
        uiState.test.submitted && sameAnswers(selected, question.answer) ? "correct" : "",
        uiState.test.submitted && selected.length && !sameAnswers(selected, question.answer) ? "wrong" : "",
      ].filter(Boolean).join(" ");

      return `<button type="button" class="${classNames}" data-id="${question.id}" title="第 ${index + 1} 题">${index + 1}</button>`;
    })
    .join("");

  bindMapJump("test");
}

function renderEmptyWorkbench(config) {
  elements.questionCountPill.textContent = "0 / 0";
  elements.questionKicker.textContent = config.kicker;
  elements.questionText.textContent = config.text;
  elements.questionCategory.textContent = config.category;
  elements.questionDifficulty.textContent = config.difficulty;
  elements.questionModePill.textContent = uiState.view === "test" ? "自测模式" : "刷题模式";
  elements.optionList.innerHTML = "";

  elements.feedbackCard.className = "feedback-card";
  elements.feedbackCard.innerHTML = `
    <h3>${config.feedbackTitle}</h3>
    <p>${config.feedbackCopy}</p>
  `;
}

function renderTestIdleState(message) {
  renderEmptyWorkbench({
    kicker: "自测尚未开始",
    text: message,
    category: getActiveBank()?.title || "未选择题库",
    difficulty: "交卷后统一评分",
    feedbackTitle: "自测说明",
    feedbackCopy: "开始自测后会随机抽题，答案会自动暂存，交卷后才会统一判分并展示解析。",
  });
}

function renderOptions(question, selected, config) {
  if (!elements.optionList) return;

  elements.optionList.innerHTML = question.options
    .map((option) => {
      const isSelected = selected.includes(option.label);
      const selectedClass = !config.revealed && isSelected ? "selected" : "";
      const reviewClass = config.revealed
        ? question.answer.includes(option.label)
          ? "correct"
          : isSelected
            ? "wrong"
            : ""
        : "";

      return `
        <button type="button" class="option-card ${selectedClass} ${reviewClass}" data-option="${option.label}">
          <span class="option-label">${option.label}</span>
          <span class="option-copy">${escapeHtml(option.text).replace(/\n/g, "<br>")}</span>
        </button>
      `;
    })
    .join("");

  elements.optionList.querySelectorAll(".option-card").forEach((button) => {
    button.addEventListener("click", () => {
      if (!config.interactive) return;
      handleOptionSelect(question, button.dataset.option);
    });
  });
}

function handleOptionSelect(question, optionLabel) {
  if (uiState.view === "test") {
    const draft = new Set(getSelection(uiState.test.answers[question.id]));

    if (question.kind === "multiple") {
      if (draft.has(optionLabel)) {
        draft.delete(optionLabel);
      } else {
        draft.add(optionLabel);
      }
    } else {
      draft.clear();
      draft.add(optionLabel);
    }

    uiState.test.answers[question.id] = Array.from(draft);
    refreshView(false);
    return;
  }

  const progress = getBankProgress();
  const draft = new Set(getSelection(progress.drafts[question.id]));

  if (question.kind === "multiple") {
    if (draft.has(optionLabel)) {
      draft.delete(optionLabel);
    } else {
      draft.add(optionLabel);
    }
  } else {
    draft.clear();
    draft.add(optionLabel);
  }

  progress.drafts[question.id] = Array.from(draft);
  persistStore();
  refreshView(false);
}

function submitAnswer() {
  if (uiState.view === "test") {
    handleTestQuestionConfirm();
    return;
  }

  if (isStudyMode()) {
    window.alert("背题模式下不记录作答，先关闭背题模式再开始答题。");
    return;
  }

  const pool = filteredPracticeQuestions();
  const question = pool.find((item) => item.id === uiState.currentQuestionId);
  if (!question) return;

  const progress = getBankProgress();
  const normalized = getSelection(progress.drafts[question.id]);
  if (!normalized.length) {
    window.alert("先选择一个答案。");
    return;
  }

  const history = getHistory(progress, question.id);
  const isCorrect = sameAnswers(normalized, question.answer);
  history.attempts += 1;
  history.lastSelected = normalized;
  history.lastOutcome = isCorrect ? "correct" : "wrong";
  history[isCorrect ? "correct" : "wrong"] += 1;
  progress.history[question.id] = history;

  if (!isCorrect && !progress.mistakeBook.includes(question.id)) {
    progress.mistakeBook.push(question.id);
  }

  uiState.revealed = true;
  persistStore();
  refreshView(false);
}

function handleTestQuestionConfirm() {
  if (!uiState.test.active) {
    startTest();
    return;
  }

  if (uiState.test.submitted) return;

  const pool = getTestQuestions();
  const question = pool.find((item) => item.id === uiState.test.currentQuestionId);
  if (!question) return;

  const selected = getSelection(uiState.test.answers[question.id]);
  if (!selected.length) {
    window.alert("先选择一个答案，再继续下一题。");
    return;
  }

  const index = pool.findIndex((item) => item.id === question.id);
  if (index < pool.length - 1) {
    uiState.test.currentQuestionId = pool[index + 1].id;
  } else {
    window.alert("本题答案已暂存，已经到最后一题，可以直接提交试卷。");
  }

  refreshView(false);
}

function revealAnswer() {
  if (uiState.view === "test" || isStudyMode()) {
    return;
  }

  const pool = filteredPracticeQuestions();
  const question = pool.find((item) => item.id === uiState.currentQuestionId);
  if (!question) return;

  const progress = getBankProgress();
  if (!getSelection(progress.drafts[question.id]).length) {
    progress.drafts[question.id] = [...question.answer];
  }

  uiState.revealed = true;
  persistStore();
  refreshView(false);
}

function shiftQuestion(offset) {
  if (uiState.view === "test") {
    const pool = getTestQuestions();
    if (!pool.length) return;
    const index = pool.findIndex((question) => question.id === uiState.test.currentQuestionId);
    const nextIndex = Math.min(Math.max(index + offset, 0), pool.length - 1);
    uiState.test.currentQuestionId = pool[nextIndex].id;
    refreshView(false);
    return;
  }

  const pool = filteredPracticeQuestions();
  if (!pool.length) return;

  const index = pool.findIndex((question) => question.id === uiState.currentQuestionId);
  const nextIndex = Math.min(Math.max(index + offset, 0), pool.length - 1);
  uiState.currentQuestionId = pool[nextIndex].id;
  uiState.revealed = isStudyMode() ? true : hasPracticeRevealedState(uiState.currentQuestionId);
  refreshView(false);
}

function startTest() {
  const bank = getActiveBank();
  if (!bank) return;

  const size = Math.min(DEFAULT_TEST_SIZE, bank.questions.length);
  const questionIds = seededShuffle(bank.questions.map((question) => question.id), Date.now()).slice(0, size);

  uiState.test = {
    active: true,
    submitted: false,
    questionIds,
    answers: {},
    currentQuestionId: questionIds[0] || null,
    result: null,
  };

  uiState.view = "test";
  persistStore();
  refreshView(true);
}

function submitTest() {
  if (!uiState.test.active || uiState.test.submitted) return;

  const pool = getTestQuestions();
  const answered = countAnsweredQuestions(uiState.test.answers);
  const unanswered = pool.length - answered;

  if (unanswered > 0 && !window.confirm(`还有 ${unanswered} 题未作答，仍然提交试卷吗？`)) {
    return;
  }

  const correct = pool.filter((question) => sameAnswers(getSelection(uiState.test.answers[question.id]), question.answer)).length;
  const wrong = pool.filter((question) => {
    const selected = getSelection(uiState.test.answers[question.id]);
    return selected.length && !sameAnswers(selected, question.answer);
  }).length;
  const score = Math.round((correct / pool.length) * 100);
  const profile = getScoreProfile(score);

  uiState.test.submitted = true;
  uiState.test.result = {
    score,
    level: profile.label,
    tone: profile.tone,
    summary: profile.summary,
    correct,
    wrong,
    unanswered,
    total: pool.length,
  };

  const progress = getBankProgress();
  progress.lastTestResult = uiState.test.result;
  persistStore();
  refreshView(false);
}

function restartTest() {
  const canRestart = !uiState.test.active
    || uiState.test.submitted
    || window.confirm("重新抽题会结束当前自测并生成一套新的 100 题，继续吗？");

  if (!canRestart) return;
  startTest();
}

function renderPracticeModeControls(studyMode) {
  if (elements.studyModeToggle) {
    elements.studyModeToggle.classList.toggle("is-active", studyMode);
  }

  if (elements.studyModeState) {
    elements.studyModeState.textContent = studyMode ? "已开启" : "关闭";
  }

  if (elements.submitAnswer) {
    elements.submitAnswer.disabled = studyMode;
    elements.submitAnswer.textContent = studyMode ? "背题模式中" : "提交答案";
  }

  if (elements.revealAnswer) {
    elements.revealAnswer.disabled = studyMode;
    elements.revealAnswer.textContent = studyMode ? "已展示解析" : "查看答案";
  }
}

function renderTestModeControls() {
  if (!elements.submitAnswer || !elements.revealAnswer) return;

  if (!uiState.test.active) {
    elements.submitAnswer.disabled = false;
    elements.submitAnswer.textContent = "开始自测";
    elements.revealAnswer.disabled = true;
    elements.revealAnswer.textContent = "交卷后看解析";
    return;
  }

  if (uiState.test.submitted) {
    elements.submitAnswer.disabled = true;
    elements.submitAnswer.textContent = "已交卷";
    elements.revealAnswer.disabled = true;
    elements.revealAnswer.textContent = "解析已展开";
    return;
  }

  elements.submitAnswer.disabled = false;
  elements.submitAnswer.textContent = "确认本题";
  elements.revealAnswer.disabled = true;
  elements.revealAnswer.textContent = "交卷后看解析";
}

function renderStudyBanner(message) {
  renderBanner(elements.studyModeBanner, message);
}

function renderTestBanner(message) {
  renderBanner(elements.testBanner, message);
}

function renderBanner(element, message) {
  if (!element) return;
  element.textContent = message || "";
  element.classList.toggle("hidden", !message);
}

function renderResultCard(result) {
  if (!elements.testResultCard) return;

  if (!result) {
    elements.testResultCard.className = "result-card hidden";
    elements.testResultCard.innerHTML = "";
    return;
  }

  elements.testResultCard.className = `result-card ${result.tone}`;
  elements.testResultCard.innerHTML = `
    <h3>自测结果：${result.level}</h3>
    <p>${result.summary}</p>
    <div class="result-grid">
      <div class="result-metric">
        <strong>得分</strong>
        <span>${result.score}</span>
      </div>
      <div class="result-metric">
        <strong>答对</strong>
        <span>${result.correct}</span>
      </div>
      <div class="result-metric">
        <strong>答错</strong>
        <span>${result.wrong}</span>
      </div>
      <div class="result-metric">
        <strong>未答</strong>
        <span>${result.unanswered}</span>
      </div>
    </div>
  `;
}

function renderStats(stats) {
  if (!elements.statGrid) return;

  elements.statGrid.innerHTML = stats
    .map(
      ([label, value]) => `
        <div class="stat-card">
          <div class="stat-label">${label}</div>
          <div class="stat-value">${value}</div>
        </div>
      `
    )
    .join("");
}

function bindMapJump(mode) {
  elements.questionMap?.querySelectorAll(".question-chip").forEach((button) => {
    button.addEventListener("click", () => {
      const questionId = Number(button.dataset.id);
      if (mode === "test") {
        uiState.test.currentQuestionId = questionId;
      } else {
        uiState.currentQuestionId = questionId;
        uiState.revealed = isStudyMode() ? true : hasPracticeRevealedState(questionId);
      }
      refreshView(false);
    });
  });
}

function getTestQuestions() {
  const bank = getActiveBank();
  if (!bank) return [];

  return uiState.test.questionIds
    .map((questionId) => bank.questionIndex.get(questionId))
    .filter(Boolean);
}

function getHistory(progress, questionId) {
  return progress.history[questionId] || {
    attempts: 0,
    correct: 0,
    wrong: 0,
    lastSelected: [],
    lastOutcome: null,
  };
}

function getSelection(raw) {
  if (!raw) return [];
  return Array.isArray(raw) ? raw : [raw];
}

function hasPracticeRevealedState(questionId) {
  const progress = getBankProgress();
  const history = getHistory(progress, questionId);
  return Boolean(history.lastOutcome && getSelection(progress.drafts[questionId]).length);
}

function isStudyMode() {
  return Boolean(store.settings?.studyMode);
}

function countAnsweredQuestions(answerMap) {
  return Object.values(answerMap).filter((value) => getSelection(value).length).length;
}

function getScoreProfile(score) {
  if (score >= 95) {
    return {
      label: "完美",
      tone: "perfect",
      summary: "这套题几乎已经完全打通，可以直接转入查漏补缺。",
    };
  }

  if (score >= 80) {
    return {
      label: "优秀",
      tone: "excellent",
      summary: "整体掌握已经很稳，继续回看错题和薄弱模块即可。",
    };
  }

  if (score >= 60) {
    return {
      label: "合格",
      tone: "pass",
      summary: "基础已经过线，建议回到刷题中心再强化错题与未做题。",
    };
  }

  return {
    label: "继续练习",
    tone: "retry",
    summary: "还没有达到合格线，建议先用背题模式过一遍，再重新自测。",
  };
}

function toggleButtonGroup(container, attr, value) {
  if (!container) return;
  container.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("is-active", button.getAttribute(attr) === value);
  });
}

function sameAnswers(left, right) {
  if (left.length !== right.length) return false;
  return [...left].sort().join("") === [...right].sort().join("");
}

function seededShuffle(items, seed) {
  const clone = [...items];
  let currentSeed = seed;

  for (let index = clone.length - 1; index > 0; index -= 1) {
    currentSeed = (currentSeed * 9301 + 49297) % 233280;
    const swapIndex = Math.floor((currentSeed / 233280) * (index + 1));
    [clone[index], clone[swapIndex]] = [clone[swapIndex], clone[index]];
  }

  return clone;
}

function hideFeedback() {
  if (!elements.feedbackCard) return;
  elements.feedbackCard.className = "feedback-card hidden";
  elements.feedbackCard.innerHTML = "";
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
