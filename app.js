const PUZZLES = {
  beginner: [
    { puzzle: "534070002600195040098002060809060003420803091700020806060500280080419005300080179", solution: "534678912672195348198342567859761423426853791713924856961537284287419635345286179" },
    { puzzle: "403020607900305001201806400508102900720000038006708205002609504800203009605010302", solution: "483921657967345821251876493548132976729564138136798245372689514814253769695417382" }
  ],
  advanced: [
    { puzzle: "534070000600195000098000060850060003400803001700020056060000280000419005000080179", solution: "534678912672195348198342567859761423426853791713924856961537284287419635345286179" },
    { puzzle: "403020600900305001001806400008102900700000008006708200002609500800203009005010302", solution: "483921657967345821251876493548132976729564138136798245372689514814253769695417382" }
  ],
  expert: [
    { puzzle: "000900002050123400030000160908000000070000090000000205091000050007439020400007000", solution: "814976532659123478732854169948265317275341896163798245391682754587439621426517983" },
    { puzzle: "300000000005009000200504000020000700160000058704310600000890100000067080000005437", solution: "397681524645279813218534976823956741169742358754318692472893165531467289986125437" }
  ],
  impossible: [
    { puzzle: "000000010400000000020000000000050407008000300001090000300400200050100000000806000", solution: "693784512487512936125963874932651487568247391741398625319475268856129743274836159" },
    { puzzle: "102060000900000005000040007070000000000000100000000030300100900000700060000508000", solution: "152867493947312685836945217673251849498673152521489736385126974219734568764598321" }
  ]
};

const difficultyNames = {
  beginner: "新手",
  advanced: "高手",
  expert: "高高手",
  impossible: "別想過關"
};

const DIFFICULTY_RULES = {
  beginner: {
    title: "新手｜完整引導",
    description: "42 個已知數字・18 組外圍提示・3 次提示・筆記與自動候選皆可用",
    hints: 3,
    allowNotes: true,
    allowAuto: true,
    immediateErrors: true,
    revealMistakes: true,
    checkRequiresFull: false,
    showRemaining: true,
    rowMask: [1,1,1,1,1,1,1,1,1],
    colMask: [1,1,1,1,1,1,1,1,1]
  },
  advanced: {
    title: "高手｜減少線索",
    description: "34 個已知數字・14 組外圍提示・2 次提示・保留筆記與自動候選",
    hints: 2,
    allowNotes: true,
    allowAuto: true,
    immediateErrors: true,
    revealMistakes: true,
    checkRequiresFull: false,
    showRemaining: true,
    rowMask: [1,1,0,1,1,1,0,1,1],
    colMask: [1,0,1,1,1,0,1,1,1]
  },
  expert: {
    title: "高高手｜自行推理",
    description: "26–27 個已知數字・10 組外圍提示・1 次提示・自動候選鎖定",
    hints: 1,
    allowNotes: true,
    allowAuto: false,
    immediateErrors: false,
    revealMistakes: false,
    checkRequiresFull: false,
    showRemaining: false,
    rowMask: [1,0,1,0,1,0,1,0,1],
    colMask: [0,1,0,1,0,1,0,1,1]
  },
  impossible: {
    title: "別想過關｜極限規則",
    description: "17 個已知數字・只給 6 組外圍提示・筆記／自動候選／提示全鎖・填滿才能檢查",
    hints: 0,
    allowNotes: false,
    allowAuto: false,
    immediateErrors: false,
    revealMistakes: false,
    checkRequiresFull: true,
    showRemaining: false,
    rowMask: [1,0,0,1,0,0,1,0,0],
    colMask: [0,1,0,0,1,0,0,1,0]
  }
};

const gameTypeNames = { sandwich: "三明治" };
const STORAGE_GAME = "sudoku-v6-current-game";
const STORAGE_STATS = "sudoku-v6-stats";
const STORAGE_SOUND = "sudoku-v6-sound";

const boardEl = document.getElementById("board");
const boardStageEl = document.getElementById("boardStage");
const colCluesEl = document.getElementById("colClues");
const rowCluesEl = document.getElementById("rowClues");
const sandwichInfoEl = document.getElementById("sandwichInfo");
const subtitleEl = document.getElementById("subtitle");
const numbersEl = document.getElementById("numbers");
const difficultyLabelEl = document.getElementById("difficultyLabel");
const timerEl = document.getElementById("timer");
const mistakesEl = document.getElementById("mistakes");
const modeLabelEl = document.getElementById("modeLabel");
const bestTimeEl = document.getElementById("bestTime");
const toastEl = document.getElementById("toast");
const pauseCoverEl = document.getElementById("pauseCover");
const winModalEl = document.getElementById("winModal");
const winTextEl = document.getElementById("winText");
const gameMessageEl = document.getElementById("gameMessage");
const playAgainBtn = document.getElementById("playAgainBtn");
const closeWinBtn = document.getElementById("closeWinBtn");
const clearDialogEl = document.getElementById("clearDialog");
const cancelClearBtn = document.getElementById("cancelClearBtn");
const confirmClearBtn = document.getElementById("confirmClearBtn");
const resumeBtn = document.getElementById("resumeBtn");
const sandwichIntroBtn = document.getElementById("sandwichIntroBtn");
const sandwichIntroDialogEl = document.getElementById("sandwichIntroDialog");
const closeSandwichIntroBtn = document.getElementById("closeSandwichIntroBtn");
const modeButtons = [...document.querySelectorAll("[data-mode]")];
const checkBtn = document.getElementById("checkBtn");
const hintBtn = document.getElementById("hintBtn");
const undoBtn = document.getElementById("undoBtn");
const redoBtn = document.getElementById("redoBtn");
const pauseBtn = document.getElementById("pauseBtn");
const soundBtn = document.getElementById("soundBtn");
const hintCountEl = document.getElementById("hintCount");
const difficultyProfileEl = document.getElementById("difficultyProfile");
const difficultyProfileTitleEl = document.getElementById("difficultyProfileTitle");
const difficultyProfileTextEl = document.getElementById("difficultyProfileText");
const networkBtn = document.getElementById("networkBtn");
const eraseBtn = document.getElementById("eraseBtn");
const resetBtn = document.getElementById("resetBtn");
const newBtn = document.getElementById("newBtn");
const clearSaveBtn = document.getElementById("clearSaveBtn");
const setupViewEl = document.getElementById("setupView");
const gameViewEl = document.getElementById("gameView");
const startGameBtn = document.getElementById("startGameBtn");
const backToMenuBtn = document.getElementById("backToMenuBtn");
const gameMenuBtn = document.getElementById("gameMenuBtn");
const gameOptionsDialogEl = document.getElementById("gameOptionsDialog");
const closeGameOptionsBtn = document.getElementById("closeGameOptionsBtn");

const gameType = "sandwich";
let difficulty = "beginner";
let puzzleIndex = 0;
let puzzle = "";
let solution = "";
let values = Array(81).fill("0");
let notes = Array.from({ length: 81 }, () => []);
let selectedIndex = null;
let mistakes = 0;
let hintsRemaining = DIFFICULTY_RULES.beginner.hints;
let seconds = 0;
let inputMode = "number";
let paused = false;
let gameFinished = false;
let validationRequested = false;
let timerId = null;
let history = [];
let future = [];
let rowClues = [];
let colClues = [];
let soundEnabled = localStorage.getItem(STORAGE_SOUND) !== "off";
let audioContext = null;
let currentView = "setup";

function initNumberPad() {
  numbersEl.innerHTML = "";
  for (let number = 1; number <= 9; number++) {
    const button = document.createElement("button");
    button.className = "number-btn";
    button.textContent = number;
    button.dataset.number = String(number);
    button.dataset.left = "9";
    button.type = "button";
    button.setAttribute("aria-label", `填入數字 ${number}，剩餘 9 個`);
    button.addEventListener("click", () => inputNumber(String(number)));
    numbersEl.appendChild(button);
  }
}

function newGame(nextPuzzle = false) {
  const list = PUZZLES[difficulty];
  if (nextPuzzle) puzzleIndex = (puzzleIndex + 1) % list.length;
  else puzzleIndex = Math.min(puzzleIndex, list.length - 1);

  const chosen = list[puzzleIndex];
  puzzle = chosen.puzzle;
  solution = chosen.solution;
  values = puzzle.split("");
  notes = Array.from({ length: 81 }, () => []);
  selectedIndex = null;
  mistakes = 0;
  hintsRemaining = DIFFICULTY_RULES[difficulty].hints;
  seconds = 0;
  inputMode = "number";
  paused = false;
  gameFinished = false;
  validationRequested = false;
  history = [];
  future = [];
  calculateSandwichClues();

  updateControls();
  renderAll();
  restartTimer();
  saveGame();
  showToast(`已開始「三明治數獨・${difficultyNames[difficulty]}」`);
}

function loadSavedGame() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_GAME));
    if (!saved || !difficultyNames[saved.difficulty] || typeof saved.puzzle !== "string" || typeof saved.solution !== "string" || saved.puzzle.length !== 81 || saved.solution.length !== 81 || !Array.isArray(saved.values) || saved.values.length !== 81) return false;

    difficulty = saved.difficulty;
    puzzleIndex = Number(saved.puzzleIndex) || 0;
    puzzle = saved.puzzle;
    solution = saved.solution;
    values = saved.values.map(String);
    notes = Array.isArray(saved.notes) && saved.notes.length === 81 ? saved.notes.map(item => Array.isArray(item) ? item.map(String) : []) : Array.from({ length: 81 }, () => []);
    selectedIndex = Number.isInteger(saved.selectedIndex) ? saved.selectedIndex : null;
    mistakes = Number(saved.mistakes) || 0;
    hintsRemaining = Number.isInteger(saved.hintsRemaining) ? saved.hintsRemaining : DIFFICULTY_RULES[saved.difficulty].hints;
    seconds = Number(saved.seconds) || 0;
    inputMode = ["number", "note", "auto"].includes(saved.inputMode) ? saved.inputMode : "number";
    paused = false;
    gameFinished = false;
    validationRequested = false;
    history = [];
    future = [];
    calculateSandwichClues();

    updateControls();
    if (inputMode === "auto") refreshAutoCandidates();
    renderAll();
    restartTimer();
    showToast("已接續上次未完成的遊戲");
    return true;
  } catch {
    return false;
  }
}

function saveGame() {
  if (gameFinished) return;
  localStorage.setItem(STORAGE_GAME, JSON.stringify({ difficulty, puzzleIndex, puzzle, solution, values, notes, selectedIndex, mistakes, hintsRemaining, seconds, inputMode }));
}

function renderAll() {
  difficultyLabelEl.textContent = difficultyNames[difficulty];
  timerEl.textContent = formatTime(seconds);
  mistakesEl.textContent = DIFFICULTY_RULES[difficulty].revealMistakes ? `${mistakes} 次` : "隱藏";
  renderBoard();
  renderSandwichClues();
  updateNumberPad();
  updateHistoryButtons();
  updateBestTime();
  updateSoundUI();
}

function cellAccessibleLabel(index) {
  const row = Math.floor(index / 9) + 1;
  const col = index % 9 + 1;
  const value = values[index];
  const fixed = puzzle[index] !== "0";
  const noteText = value === "0" && notes[index].length ? `，筆記 ${notes[index].join("、")}` : "";
  const valueText = value === "0" ? "空白" : `數字 ${value}`;
  return `第 ${row} 列，第 ${col} 欄，${valueText}${noteText}，${fixed ? "題目數字，不可修改" : "可修改"}`;
}

function renderBoard() {
  boardEl.innerHTML = "";
  const activeIndex = selectedIndex ?? 0;

  values.forEach((value, index) => {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "cell";
    cell.dataset.index = String(index);
    cell.setAttribute("role", "gridcell");
    cell.setAttribute("aria-rowindex", String(Math.floor(index / 9) + 1));
    cell.setAttribute("aria-colindex", String(index % 9 + 1));
    cell.setAttribute("aria-selected", String(index === selectedIndex));
    cell.setAttribute("aria-readonly", String(puzzle[index] !== "0"));
    cell.setAttribute("aria-label", cellAccessibleLabel(index));
    cell.tabIndex = index === activeIndex ? 0 : -1;

    if (puzzle[index] !== "0") cell.classList.add("fixed");
    if (value === "1" || value === "9") cell.classList.add("crust");

    if (value !== "0") {
      cell.textContent = value;
    } else if (notes[index].length) {
      const noteGrid = document.createElement("span");
      noteGrid.className = "notes-grid";
      noteGrid.setAttribute("aria-hidden", "true");
      for (let n = 1; n <= 9; n++) {
        const slot = document.createElement("span");
        slot.className = "note-slot";
        slot.textContent = notes[index].includes(String(n)) ? String(n) : "";
        noteGrid.appendChild(slot);
      }
      cell.appendChild(noteGrid);
    }

    cell.addEventListener("click", () => selectCell(index));
    boardEl.appendChild(cell);
  });
  refreshHighlights();
}

function refreshHighlights() {
  const cells = [...boardEl.children];
  cells.forEach((cell, index) => {
    cell.classList.remove("selected", "related", "same-number", "wrong");
    if (isIncorrect(index)) cell.classList.add("wrong");
    if (selectedIndex === null) return;

    const selectedRow = Math.floor(selectedIndex / 9);
    const selectedCol = selectedIndex % 9;
    const row = Math.floor(index / 9);
    const col = index % 9;
    const sameBox = Math.floor(row / 3) === Math.floor(selectedRow / 3) && Math.floor(col / 3) === Math.floor(selectedCol / 3);
    if (row === selectedRow || col === selectedCol || sameBox) cell.classList.add("related");
    const selectedValue = values[selectedIndex];
    if (selectedValue !== "0" && values[index] === selectedValue) cell.classList.add("same-number");
    const selected = index === selectedIndex;
    if (selected) cell.classList.add("selected");
    cell.setAttribute("aria-selected", String(selected));
    cell.tabIndex = index === (selectedIndex ?? 0) ? 0 : -1;
  });
  updateClueHighlights();
}

function isIncorrect(index) {
  const rules = DIFFICULTY_RULES[difficulty];
  if (!rules.immediateErrors && !validationRequested && !gameFinished) return false;
  const value = values[index];
  if (value === "0" || puzzle[index] !== "0") return false;
  return value !== solution[index] || hasDuplicate(index);
}

function hasDuplicate(index) {
  const value = values[index];
  if (value === "0") return false;
  const row = Math.floor(index / 9);
  const col = index % 9;
  for (let i = 0; i < 81; i++) {
    if (i === index || values[i] !== value) continue;
    const otherRow = Math.floor(i / 9);
    const otherCol = i % 9;
    const sameBox = Math.floor(row / 3) === Math.floor(otherRow / 3) && Math.floor(col / 3) === Math.floor(otherCol / 3);
    if (row === otherRow || col === otherCol || sameBox) return true;
  }
  return false;
}

function selectCell(index) {
  if (paused || gameFinished) return;
  selectedIndex = index;
  refreshHighlights();
  saveGame();
  playTone(420, .025, "sine", .025);
}

function inputNumber(number) {
  if (paused || gameFinished || selectedIndex === null || puzzle[selectedIndex] !== "0") return;
  pushHistory();
  validationRequested = false;

  if (inputMode === "note" && values[selectedIndex] === "0") {
    toggleNote(selectedIndex, number);
    playTone(520, .035, "sine", .035);
  } else {
    values[selectedIndex] = number;
    notes[selectedIndex] = [];
    if (number !== solution[selectedIndex]) {
      mistakes++;
      playTone(165, .12, "square", .035);
      if (DIFFICULTY_RULES[difficulty].immediateErrors) showToast("這個數字不正確");
    } else {
      removeNoteFromPeers(selectedIndex, number);
      playTone(690, .055, "sine", .045);
    }
    if (inputMode === "auto") refreshAutoCandidates();
  }

  future = [];
  renderAll();
  saveGame();
  checkWin();
}

function toggleNote(index, number) {
  const set = new Set(notes[index]);
  set.has(number) ? set.delete(number) : set.add(number);
  notes[index] = [...set].sort();
}

function eraseCell() {
  if (paused || gameFinished || selectedIndex === null || puzzle[selectedIndex] !== "0" || (values[selectedIndex] === "0" && notes[selectedIndex].length === 0)) return;
  pushHistory();
  values[selectedIndex] = "0";
  notes[selectedIndex] = [];
  validationRequested = false;
  if (inputMode === "auto") refreshAutoCandidates();
  future = [];
  renderAll();
  saveGame();
  playTone(330, .035, "sine", .025);
}

function giveHint() {
  if (paused || gameFinished) return;
  if (hintsRemaining <= 0) {
    showToast(difficulty === "impossible" ? "「別想過關」已鎖定提示 😈" : "本局提示已用完");
    playTone(150, .10, "square", .03);
    return;
  }

  const targets = values
    .map((value, index) => value !== solution[index] && puzzle[index] === "0" ? index : -1)
    .filter(index => index >= 0);

  if (!targets.length) return;

  const target = targets.includes(selectedIndex) ? selectedIndex : targets[0];
  pushHistory();
  hintsRemaining--;
  values[target] = solution[target];
  notes[target] = [];
  selectedIndex = target;
  removeNoteFromPeers(target, values[target]);
  if (inputMode === "auto") refreshAutoCandidates();
  validationRequested = false;
  future = [];
  renderAll();
  saveGame();
  playSuccessSound();
  showToast(`已填入一格提示，剩餘 ${hintsRemaining} 次`);
  checkWin();
}

function removeNoteFromPeers(index, number) {
  const row = Math.floor(index / 9);
  const col = index % 9;
  notes = notes.map((cellNotes, i) => {
    const otherRow = Math.floor(i / 9);
    const otherCol = i % 9;
    const related = otherRow === row || otherCol === col || (Math.floor(otherRow / 3) === Math.floor(row / 3) && Math.floor(otherCol / 3) === Math.floor(col / 3));
    return related ? cellNotes.filter(note => note !== number) : cellNotes;
  });
}

function resetCurrentGame() {
  pushHistory();
  values = puzzle.split("");
  notes = Array.from({ length: 81 }, () => []);
  selectedIndex = null;
  mistakes = 0;
  hintsRemaining = DIFFICULTY_RULES[difficulty].hints;
  seconds = 0;
  inputMode = "number";
  paused = false;
  validationRequested = false;
  future = [];
  updateControls();
  renderAll();
  restartTimer();
  saveGame();
  showToast("本局已重置");
}

function pushHistory() {
  history.push(snapshot());
  if (history.length > 100) history.shift();
  updateHistoryButtons();
}

function snapshot() {
  return { values: [...values], notes: notes.map(item => [...item]), selectedIndex, mistakes, hintsRemaining, inputMode, validationRequested };
}

function restoreSnapshot(state) {
  values = [...state.values];
  notes = state.notes.map(item => [...item]);
  selectedIndex = state.selectedIndex;
  mistakes = state.mistakes;
  hintsRemaining = Number.isInteger(state.hintsRemaining) ? state.hintsRemaining : hintsRemaining;
  inputMode = state.inputMode || "number";
  validationRequested = Boolean(state.validationRequested);
  updateControls();
  renderAll();
  saveGame();
}

function undo() {
  if (paused || gameFinished || !history.length) return;
  future.push(snapshot());
  restoreSnapshot(history.pop());
  playTone(310, .035, "sine", .025);
}

function redo() {
  if (paused || gameFinished || !future.length) return;
  history.push(snapshot());
  restoreSnapshot(future.pop());
  playTone(390, .035, "sine", .025);
}

function setInputMode(mode) {
  if (paused || gameFinished || !["number", "note", "auto"].includes(mode)) return;

  const rules = DIFFICULTY_RULES[difficulty];
  if (mode === "note" && !rules.allowNotes) {
    showToast("「別想過關」已鎖定筆記功能 🔒");
    playTone(150, .10, "square", .03);
    return;
  }
  if (mode === "auto" && !rules.allowAuto) {
    showToast(difficulty === "impossible" ? "「別想過關」已鎖定自動候選 🔒" : "高高手模式不提供自動候選");
    playTone(150, .10, "square", .03);
    return;
  }

  inputMode = mode;
  if (inputMode === "auto") refreshAutoCandidates();
  updateControls();
  renderAll();
  saveGame();
  playTone(mode === "note" ? 620 : mode === "auto" ? 760 : 420, .04, "sine", .03);
}

function getCandidates(index) {
  if (values[index] !== "0") return [];
  const row = Math.floor(index / 9);
  const col = index % 9;
  const used = new Set();
  for (let i = 0; i < 81; i++) {
    const otherRow = Math.floor(i / 9);
    const otherCol = i % 9;
    const sameGroup = otherRow === row || otherCol === col || (Math.floor(otherRow / 3) === Math.floor(row / 3) && Math.floor(otherCol / 3) === Math.floor(col / 3));
    if (sameGroup && values[i] !== "0") used.add(values[i]);
  }
  return ["1","2","3","4","5","6","7","8","9"].filter(number => !used.has(number));
}

function refreshAutoCandidates() {
  notes = notes.map((_, index) => values[index] === "0" ? getCandidates(index) : []);
}

function checkBoard() {
  if (paused || gameFinished) return;

  const rules = DIFFICULTY_RULES[difficulty];
  let wrong = 0;
  let empty = 0;

  values.forEach((value, index) => {
    if (value === "0") empty++;
    else if (value !== solution[index]) wrong++;
  });

  if (rules.checkRequiresFull && empty > 0) {
    showToast(`「別想過關」必須先填滿，還剩 ${empty} 格`);
    playTone(170, .10, "square", .03);
    return;
  }

  const clueErrors = countCompletedClueErrors();

  if (difficulty === "impossible") {
    if (wrong > 0 || clueErrors > 0) {
      showToast("尚未過關：數字或外圍提示仍有錯誤，但不會告訴你位置 😈");
      playTone(145, .16, "square", .04);
    } else {
      checkWin();
    }
    return;
  }

  validationRequested = true;
  renderAll();

  if (wrong > 0 || clueErrors > 0) {
    const parts = [];
    if (wrong > 0) parts.push(`${wrong} 格數字不正確`);
    if (clueErrors > 0) parts.push(`${clueErrors} 條已提供的三明治提示不符`);
    showToast(parts.join("，"));
    playTone(170, .12, "square", .035);
  } else if (empty > 0) {
    showToast(`目前正確，還剩 ${empty} 格`);
    playSuccessSound();
  } else {
    checkWin();
  }
}


function updateStartButton() {
  const hasProgress =
    seconds > 0 ||
    values.some((value, index) => puzzle[index] === "0" && value !== "0");

  startGameBtn.textContent = hasProgress && !gameFinished ? "繼續遊戲" : "開始遊戲";
}

function showSetupView() {
  currentView = "setup";
  gameViewEl.hidden = true;
  setupViewEl.hidden = false;
  document.body.classList.remove("game-mode");
  document.body.classList.add("setup-mode");

  if (!gameFinished) paused = true;
  updatePauseUI();
  updateStartButton();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function showGameView() {
  if (gameFinished) newGame(true);

  currentView = "game";
  setupViewEl.hidden = true;
  gameViewEl.hidden = false;
  document.body.classList.remove("setup-mode");
  document.body.classList.add("game-mode");

  if (!gameFinished) paused = false;
  updatePauseUI();
  renderAll();
  saveGame();

  requestAnimationFrame(() => {
    const target = boardEl.querySelector(`[data-index="${selectedIndex ?? 0}"]`);
    target?.focus();
  });
}

function togglePause() {
  if (gameFinished) return;
  paused = !paused;
  updatePauseUI();
  saveGame();
  playTone(paused ? 260 : 500, .06, "sine", .03);
}

function updatePauseUI() {
  pauseBtn.classList.toggle("active", paused);
  pauseBtn.setAttribute("aria-pressed", String(paused));
  pauseBtn.querySelector(".icon").textContent = paused ? "▶" : "⏸";
  pauseBtn.querySelector(".label").textContent = paused ? "繼續" : "暫停";

  const canShowPauseDialog =
    currentView === "game" &&
    paused &&
    document.visibilityState !== "hidden";

  if (canShowPauseDialog && !pauseCoverEl.open) {
    pauseCoverEl.showModal();
    resumeBtn.focus();
  } else if (!canShowPauseDialog && pauseCoverEl.open) {
    pauseCoverEl.close();
    if (currentView === "game") pauseBtn.focus();
  }
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  localStorage.setItem(STORAGE_SOUND, soundEnabled ? "on" : "off");
  updateSoundUI();
  if (soundEnabled) playTone(610, .055, "sine", .04);
}

function updateSoundUI() {
  soundBtn.classList.toggle("active", soundEnabled);
  soundBtn.setAttribute("aria-pressed", String(soundEnabled));
  soundBtn.querySelector(".icon").textContent = soundEnabled ? "🔊" : "🔇";
}

function updateControls() {
  const rules = DIFFICULTY_RULES[difficulty];

  document.querySelectorAll("[data-difficulty]").forEach(button => {
    const active = button.dataset.difficulty === difficulty;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  if ((inputMode === "note" && !rules.allowNotes) || (inputMode === "auto" && !rules.allowAuto)) {
    inputMode = "number";
    notes = Array.from({ length: 81 }, (_, index) => values[index] === "0" ? notes[index] : []);
  }

  modeButtons.forEach(button => {
    const mode = button.dataset.mode;
    const allowed = mode === "number" || (mode === "note" ? rules.allowNotes : rules.allowAuto);
    const active = mode === inputMode;

    button.classList.toggle("active", active);
    button.classList.toggle("locked", !allowed);
    button.setAttribute("aria-pressed", String(active));
    button.disabled = !allowed;
    button.setAttribute(
      "aria-label",
      allowed
        ? (mode === "number" ? "填數字模式" : mode === "note" ? "鉛筆筆記模式" : "自動候選模式")
        : `${mode === "note" ? "鉛筆筆記" : "自動候選"}，此難度已鎖定`
    );
  });

  modeLabelEl.textContent =
    inputMode === "note" ? "筆記" :
    inputMode === "auto" ? "自動候選" :
    "填數字";

  hintBtn.disabled = hintsRemaining <= 0;
  hintBtn.classList.toggle("locked", rules.hints === 0);
  hintCountEl.textContent = rules.hints === 0 ? "" : String(hintsRemaining);
  hintBtn.setAttribute(
    "aria-label",
    rules.hints === 0 ? "提示，此難度已鎖定" : `使用提示，剩餘 ${hintsRemaining} 次`
  );

  numbersEl.classList.toggle("hide-remaining", !rules.showRemaining);

  difficultyProfileEl.classList.toggle("impossible", difficulty === "impossible");
  difficultyProfileTitleEl.textContent = rules.title;
  difficultyProfileTextEl.textContent = rules.description;

  sandwichInfoEl.hidden = false;
  subtitleEl.textContent = "找到 1 與 9，讓外圍提示等於兩者之間的數字總和。";
  updatePauseUI();
}

function updateNumberPad() {
  [...numbersEl.children].forEach(button => {
    const number = button.dataset.number;
    const correctCount = values.reduce((total, value, index) => total + (value === number && value === solution[index] ? 1 : 0), 0);
    const remaining = Math.max(0, 9 - correctCount);
    button.dataset.left = DIFFICULTY_RULES[difficulty].showRemaining ? String(remaining) : "";
    button.classList.toggle("complete", remaining === 0);
    button.disabled = remaining === 0;
    button.setAttribute("aria-label", `填入數字 ${number}，剩餘 ${remaining} 個`);
  });
}

function updateHistoryButtons() {
  undoBtn.disabled = history.length === 0;
  redoBtn.disabled = future.length === 0;
}

function sandwichSum(line) {
  const first = line.indexOf("1");
  const ninth = line.indexOf("9");
  if (first < 0 || ninth < 0) return null;
  const start = Math.min(first, ninth) + 1;
  const end = Math.max(first, ninth);
  return line.slice(start, end).reduce((sum, value) => sum + Number(value || 0), 0);
}

function calculateSandwichClues() {
  const solved = solution.split("");
  rowClues = Array.from({ length: 9 }, (_, row) => sandwichSum(solved.slice(row * 9, row * 9 + 9)));
  colClues = Array.from({ length: 9 }, (_, col) => sandwichSum(Array.from({ length: 9 }, (_, row) => solved[row * 9 + col])));
}

function renderSandwichClues() {
  colCluesEl.innerHTML = "";
  rowCluesEl.innerHTML = "";
  const rules = DIFFICULTY_RULES[difficulty];

  colClues.forEach((clue, col) => {
    const visible = Boolean(rules.colMask[col]);
    const el = document.createElement("div");
    el.className = "sandwich-clue";
    el.classList.toggle("unavailable", !visible);
    el.textContent = visible ? clue : "";
    el.dataset.col = String(col);
    el.dataset.visible = String(visible);
    el.setAttribute("aria-label", visible ? `第 ${col + 1} 欄三明治提示 ${clue}` : `第 ${col + 1} 欄沒有提供外圍提示`);
    colCluesEl.appendChild(el);
  });

  rowClues.forEach((clue, row) => {
    const visible = Boolean(rules.rowMask[row]);
    const el = document.createElement("div");
    el.className = "sandwich-clue";
    el.classList.toggle("unavailable", !visible);
    el.textContent = visible ? clue : "";
    el.dataset.row = String(row);
    el.dataset.visible = String(visible);
    el.setAttribute("aria-label", visible ? `第 ${row + 1} 列三明治提示 ${clue}` : `第 ${row + 1} 列沒有提供外圍提示`);
    rowCluesEl.appendChild(el);
  });

  updateClueHighlights();
}

function getRow(row) {
  return values.slice(row * 9, row * 9 + 9);
}

function getCol(col) {
  return Array.from({ length: 9 }, (_, row) => values[row * 9 + col]);
}

function lineComplete(line) {
  return line.every(value => value !== "0");
}

function updateClueHighlights() {
  const selectedRow = selectedIndex === null ? -1 : Math.floor(selectedIndex / 9);
  const selectedCol = selectedIndex === null ? -1 : selectedIndex % 9;

  [...rowCluesEl.children].forEach((el, row) => {
    const visible = el.dataset.visible === "true";
    const line = getRow(row);
    const complete = lineComplete(line);
    const correct = complete && sandwichSum(line) === rowClues[row];
    const wrong = complete && !correct && difficulty !== "impossible";
    el.classList.toggle("active", visible && row === selectedRow);
    el.classList.toggle("satisfied", visible && correct);
    el.classList.toggle("invalid", visible && wrong);
  });

  [...colCluesEl.children].forEach((el, col) => {
    const visible = el.dataset.visible === "true";
    const line = getCol(col);
    const complete = lineComplete(line);
    const correct = complete && sandwichSum(line) === colClues[col];
    const wrong = complete && !correct && difficulty !== "impossible";
    el.classList.toggle("active", visible && col === selectedCol);
    el.classList.toggle("satisfied", visible && correct);
    el.classList.toggle("invalid", visible && wrong);
  });
}

function countCompletedClueErrors() {
  const rules = DIFFICULTY_RULES[difficulty];
  let errors = 0;

  for (let i = 0; i < 9; i++) {
    const row = getRow(i);
    const col = getCol(i);

    if (rules.rowMask[i] && lineComplete(row) && sandwichSum(row) !== rowClues[i]) errors++;
    if (rules.colMask[i] && lineComplete(col) && sandwichSum(col) !== colClues[i]) errors++;
  }

  return errors;
}

function sandwichBoardValid() {
  const rules = DIFFICULTY_RULES[difficulty];

  for (let i = 0; i < 9; i++) {
    if (rules.rowMask[i] && sandwichSum(getRow(i)) !== rowClues[i]) return false;
    if (rules.colMask[i] && sandwichSum(getCol(i)) !== colClues[i]) return false;
  }

  return true;
}

function checkWin() {
  if (values.join("") !== solution || !sandwichBoardValid()) {
    if (difficulty === "impossible" && values.every(value => value !== "0")) {
      showToast("棋盤填滿了，但數字或已提供的三明治提示仍不正確 😈");
      playTone(145, .16, "square", .04);
    }
    return;
  }

  gameFinished = true;
  paused = false;
  clearInterval(timerId);
  localStorage.removeItem(STORAGE_GAME);
  const isNewBest = saveBestTime();
  updateBestTime();
  playWinSound();
  winTextEl.textContent = `你以 ${formatTime(seconds)} 完成「三明治數獨・${difficultyNames[difficulty]}」，錯誤 ${mistakes} 次。${isNewBest ? " 這是新的最佳紀錄！" : ""}`;
  setTimeout(() => {
    if (!winModalEl.open) winModalEl.showModal();
    playAgainBtn.focus();
  }, 240);
}

function statsKey() {
  return `sandwich:${difficulty}`;
}

function getStats() {
  try { return JSON.parse(localStorage.getItem(STORAGE_STATS)) || {}; }
  catch { return {}; }
}

function saveBestTime() {
  const stats = getStats();
  const key = statsKey();
  const previous = Number(stats[key]?.bestTime);
  const isNewBest = !previous || seconds < previous;
  stats[key] = { bestTime: isNewBest ? seconds : previous, completed: (Number(stats[key]?.completed) || 0) + 1 };
  localStorage.setItem(STORAGE_STATS, JSON.stringify(stats));
  return isNewBest;
}

function updateBestTime() {
  const best = Number(getStats()[statsKey()]?.bestTime);
  bestTimeEl.textContent = best ? formatTime(best) : "尚無紀錄";
}

function clearRecords() {
  localStorage.removeItem(STORAGE_GAME);
  localStorage.removeItem(STORAGE_STATS);
  updateBestTime();
  showToast("遊戲進度與最佳紀錄已清除");
}

function restartTimer() {
  clearInterval(timerId);
  timerId = setInterval(() => {
    if (!paused && !gameFinished) {
      seconds++;
      timerEl.textContent = formatTime(seconds);
      if (seconds % 5 === 0) saveGame();
    }
  }, 1000);
}

function formatTime(totalSeconds) {
  return `${Math.floor(totalSeconds / 60).toString().padStart(2, "0")}:${(totalSeconds % 60).toString().padStart(2, "0")}`;
}

function showToast(message) {
  toastEl.textContent = message;
  gameMessageEl.textContent = "";
  requestAnimationFrame(() => { gameMessageEl.textContent = message; });
  toastEl.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toastEl.classList.remove("show"), 1900);
}

function moveSelection(deltaRow, deltaCol) {
  if (paused || gameFinished) return;
  if (selectedIndex === null) selectedIndex = 0;
  else {
    const row = Math.floor(selectedIndex / 9);
    const col = selectedIndex % 9;
    selectedIndex = Math.max(0, Math.min(8, row + deltaRow)) * 9 + Math.max(0, Math.min(8, col + deltaCol));
  }
  refreshHighlights();
  const selectedCell = boardEl.querySelector(`[data-index="${selectedIndex}"]`);
  selectedCell?.focus();
  saveGame();
}

function playTone(frequency, duration, type = "sine", volume = .035) {
  if (!soundEnabled) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + duration);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
  } catch {}
}

function playSuccessSound() {
  playTone(600, .08, "sine", .04);
  setTimeout(() => playTone(820, .10, "sine", .04), 70);
}

function playWinSound() {
  [523, 659, 784, 1046].forEach((frequency, index) => setTimeout(() => playTone(frequency, .22, "sine", .045), index * 105));
}

sandwichIntroBtn.addEventListener("click", () => {
  if (!sandwichIntroDialogEl.open) sandwichIntroDialogEl.showModal();
  closeSandwichIntroBtn.focus();
});

closeSandwichIntroBtn.addEventListener("click", () => sandwichIntroDialogEl.close());

sandwichIntroDialogEl.addEventListener("close", () => {
  sandwichIntroBtn.focus();
});



networkBtn.addEventListener("click", () => {
  showToast("網路功能已預留：下一步可加入房間碼、排行榜與雲端進度 🌐");
});


startGameBtn.addEventListener("click", showGameView);
backToMenuBtn.addEventListener("click", showSetupView);

gameMenuBtn.addEventListener("click", () => {
  if (!gameOptionsDialogEl.open) gameOptionsDialogEl.showModal();
  closeGameOptionsBtn.focus();
});

closeGameOptionsBtn.addEventListener("click", () => gameOptionsDialogEl.close());

gameOptionsDialogEl.addEventListener("close", () => {
  if (currentView === "game") gameMenuBtn.focus();
});

[newBtn, resetBtn, checkBtn].forEach(button => {
  button.addEventListener("click", () => {
    if (gameOptionsDialogEl.open) gameOptionsDialogEl.close();
  });
});

document.querySelectorAll("[data-difficulty]").forEach(button => button.addEventListener("click", () => {
  difficulty = button.dataset.difficulty;
  puzzleIndex = 0;
  newGame(false);

  if (currentView === "setup") {
    paused = true;
    updatePauseUI();
    updateStartButton();
  }
}));

modeButtons.forEach(button => button.addEventListener("click", () => setInputMode(button.dataset.mode)));
checkBtn.addEventListener("click", checkBoard);
undoBtn.addEventListener("click", undo);
redoBtn.addEventListener("click", redo);
pauseBtn.addEventListener("click", togglePause);
resumeBtn.addEventListener("click", togglePause);
pauseCoverEl.addEventListener("cancel", event => {
  event.preventDefault();
  if (paused) togglePause();
});
eraseBtn.addEventListener("click", eraseCell);
hintBtn.addEventListener("click", giveHint);
soundBtn.addEventListener("click", toggleSound);
resetBtn.addEventListener("click", resetCurrentGame);
newBtn.addEventListener("click", () => newGame(true));
playAgainBtn.addEventListener("click", () => {
  winModalEl.close();
  newGame(true);
});
closeWinBtn.addEventListener("click", () => {
  winModalEl.close();
  const cell = boardEl.querySelector(`[data-index="${selectedIndex ?? 0}"]`);
  cell?.focus();
});
clearSaveBtn.addEventListener("click", () => {
  if (!clearDialogEl.open) clearDialogEl.showModal();
  cancelClearBtn.focus();
});
cancelClearBtn.addEventListener("click", () => clearDialogEl.close());
confirmClearBtn.addEventListener("click", () => {
  clearRecords();
  clearDialogEl.close();
});

document.addEventListener("keydown", event => {
  const modifier = event.ctrlKey || event.metaKey;
  if (modifier && event.key.toLowerCase() === "z") { event.preventDefault(); event.shiftKey ? redo() : undo(); return; }
  if (modifier && event.key.toLowerCase() === "y") { event.preventDefault(); redo(); return; }
  if (event.key >= "1" && event.key <= "9") inputNumber(event.key);
  if (["Backspace", "Delete", "0"].includes(event.key)) eraseCell();
  if (event.key.toLowerCase() === "f") setInputMode("number");
  if (event.key.toLowerCase() === "n") setInputMode("note");
  if (event.key.toLowerCase() === "a") setInputMode("auto");
  if (event.key.toLowerCase() === "p" || event.key === " ") { event.preventDefault(); togglePause(); }
  if (event.key === "ArrowUp") moveSelection(-1, 0);
  if (event.key === "ArrowDown") moveSelection(1, 0);
  if (event.key === "ArrowLeft") moveSelection(0, -1);
  if (event.key === "ArrowRight") moveSelection(0, 1);
});

window.addEventListener("beforeunload", saveGame);
document.addEventListener("visibilitychange", () => {
  if (document.hidden && !gameFinished && !paused) {
    paused = true;
    saveGame();
  }
  updatePauseUI();
});

initNumberPad();
if (!loadSavedGame()) newGame(false);
showSetupView();