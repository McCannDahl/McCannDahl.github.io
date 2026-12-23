// Treasure Hunt clues. Replace each `image` path with your own picture.
// `password` is what the children type after finding the sticky note.
// `math` holds two single-digit addition/subtraction problems.
const CLUES = [
  {
    image: "images/clue1.jpg", // Dollhouse horse castle
    password: "Horse",
    math: [
      { question: "6 + 2 = ?", answer: 8 },
      { question: "9 - 6 = ?", answer: 3 },
    ],
  },
  {
    image: "images/clue2.jpg", // Mega Bloks bag
    password: "Bloks",
    math: [
      { question: "2 + 3 = ?", answer: 5 },
      { question: "4 - 1 = ?", answer: 3 },
    ],
  },
  {
    image: "images/clue3.jpg", // Pink and green mini Christmas trees
    password: "Tree",
    math: [
      { question: "5 + 3 = ?", answer: 8 },
      { question: "8 - 4 = ?", answer: 4 },
    ],
  },
  {
    image: "images/clue4.jpg", // Bathroom basket with toilet paper
    password: "Toilet",
    math: [
      { question: "4 + 4 = ?", answer: 8 },
      { question: "7 - 3 = ?", answer: 4 },
    ],
  },
  {
    image: "images/clue5.jpg", // Laundry basket with bunny
    password: "Bunny",
    math: [
      { question: "6 + 3 = ?", answer: 9 },
      { question: "8 - 6 = ?", answer: 2 },
    ],
  },
  {
    image: "images/clue6.jpg", // Fruit snacks box in pantry
    password: "Snacks",
    math: [
      { question: "3 + 3 = ?", answer: 6 },
      { question: "7 - 4 = ?", answer: 3 },
    ],
  },
  {
    image: "images/clue7.jpg", // Orange bucket with glove
    password: "Bucket",
    math: [
      { question: "1 + 6 = ?", answer: 7 },
      { question: "8 - 5 = ?", answer: 3 },
    ],
  },
  {
    image: "images/clue8.jpg", // Paper towels under the sink
    password: "Paper",
    math: [
      { question: "5 + 4 = ?", answer: 9 },
      { question: "7 - 1 = ?", answer: 6 },
    ],
  },
  {
    image: "images/clue9.jpg", // Pots and pans cabinet
    password: "Pots",
    math: [
      { question: "4 + 5 = ?", answer: 9 },
      { question: "6 - 2 = ?", answer: 4 },
    ],
  },
  {
    image: "images/clue10.jpg", // Succulents on windowsill
    password: "Plants",
    math: [
      { question: "2 + 6 = ?", answer: 8 },
      { question: "9 - 7 = ?", answer: 2 },
    ],
  },
  {
    image: "images/clue11.jpg", // Toy castle on shelf
    password: "Castle",
    math: [
      { question: "1 + 8 = ?", answer: 9 },
      { question: "9 - 5 = ?", answer: 4 },
    ],
  },
  {
    image: "images/clue12.jpg", // Toy stroller in garage
    password: "Stroller",
    math: [
      { question: "2 + 5 = ?", answer: 7 },
      { question: "5 - 2 = ?", answer: 3 },
    ],
  },
  {
    image: "images/clue13.jpg", // Unicorn art
    password: "Unicorn",
    math: [
      { question: "5 + 2 = ?", answer: 7 },
      { question: "6 - 4 = ?", answer: 2 },
    ],
  },
  {
    image: "images/clue14.jpg", // Dollhouse bathroom
    password: "Doll",
    math: [
      { question: "2 + 2 = ?", answer: 4 },
      { question: "5 - 1 = ?", answer: 4 },
    ],
  },
  {
    image: "images/clue15.jpg", // Toy bin in play kitchen
    password: "Toys",
    math: [
      { question: "4 + 3 = ?", answer: 7 },
      { question: "8 - 7 = ?", answer: 1 },
    ],
  },
  {
    image: "images/clue16.jpg", // Lion King II book
    password: "Lion",
    math: [
      { question: "3 + 4 = ?", answer: 7 },
      { question: "9 - 2 = ?", answer: 7 },
    ],
  },
  {
    image: "images/clue17.jpg", // Fish pillow in crib
    password: "Fish",
    math: [
      { question: "1 + 7 = ?", answer: 8 },
      { question: "6 - 5 = ?", answer: 1 },
    ],
  },
  {
    image: "images/clue18.jpg", // Wall organizer with pens
    password: "Pens",
    math: [
      { question: "1 + 4 = ?", answer: 5 },
      { question: "7 - 2 = ?", answer: 5 },
    ],
  },
  {
    image: "images/clue19.jpg", // Foosball table
    password: "Foosball",
    math: [
      { question: "3 + 5 = ?", answer: 8 },
      { question: "6 - 3 = ?", answer: 3 },
    ],
  },
  {
    image: "images/clue20.jpg", // Baby bassinet
    password: "Baby",
    math: [
      { question: "3 + 2 = ?", answer: 5 },
      { question: "9 - 8 = ?", answer: 1 },
    ],
  },
];

const els = {
  progress: document.getElementById("progress"),
  clueCard: document.getElementById("clue-card"),
  image: document.getElementById("clue-image"),
  password: document.getElementById("password-input"),
  math1Text: document.getElementById("math1-text"),
  math1Input: document.getElementById("math1-input"),
  math2Text: document.getElementById("math2-text"),
  math2Input: document.getElementById("math2-input"),
  check: document.getElementById("check-button"),
  feedback: document.getElementById("feedback"),
  winCard: document.getElementById("win-card"),
  restart: document.getElementById("restart-button"),
};

const STORAGE_KEY = "treasureHuntProgress3";

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { clue: 0, won: false };
    const data = JSON.parse(raw);
    const clue = Number.isInteger(data.clue) ? data.clue : 0;
    return {
      clue: Math.min(Math.max(clue, 0), CLUES.length - 1),
      won: data.won === true,
    };
  } catch (_) {
    return { clue: 0, won: false };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ clue: currentClue, won: hasWon })
    );
  } catch (_) {
    // localStorage may be unavailable (private mode, etc.) — fail silently.
  }
}

function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (_) {}
}

const initial = loadProgress();
let currentClue = initial.clue;
let hasWon = initial.won;

function renderClue(index) {
  const clue = CLUES[index];
  els.progress.textContent = `Clue ${index + 1} of ${CLUES.length}`;
  els.image.src = clue.image;
  els.image.alt = `Clue ${index + 1} picture`;
  els.password.value = "";
  els.math1Text.textContent = clue.math[0].question;
  els.math2Text.textContent = clue.math[1].question;
  els.math1Input.value = "";
  els.math2Input.value = "";
  els.feedback.textContent = "";
  els.feedback.className = "feedback";
  els.password.focus();
}

function checkAnswers() {
  const clue = CLUES[currentClue];
  const password = els.password.value.trim().toUpperCase();
  const m1 = Number(els.math1Input.value);
  const m2 = Number(els.math2Input.value);

  const passwordOk = password === clue.password.toUpperCase();
  const math1Ok = m1 === clue.math[0].answer;
  const math2Ok = m2 === clue.math[1].answer;

  if (passwordOk && math1Ok && math2Ok) {
    els.feedback.textContent = "🌟 Yes! On to the next clue! 🌟";
    els.feedback.className = "feedback success";
    setTimeout(() => {
      currentClue += 1;
      if (currentClue >= CLUES.length) {
        hasWon = true;
        saveProgress();
        showWin();
      } else {
        saveProgress();
        renderClue(currentClue);
      }
    }, 900);
    return;
  }

  const problems = [];
  if (!passwordOk) problems.push("the password");
  if (!math1Ok) problems.push("the first math problem");
  if (!math2Ok) problems.push("the second math problem");
  els.feedback.textContent = `Try again — check ${problems.join(" and ")}.`;
  els.feedback.className = "feedback error";
}

function showWin() {
  els.clueCard.classList.add("hidden");
  els.winCard.classList.remove("hidden");
  els.progress.textContent = "All clues found!";
}

function restart() {
  currentClue = 0;
  hasWon = false;
  clearProgress();
  els.winCard.classList.add("hidden");
  els.clueCard.classList.remove("hidden");
  renderClue(currentClue);
}

els.check.addEventListener("click", checkAnswers);

[els.password, els.math1Input, els.math2Input].forEach((input) => {
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") checkAnswers();
  });
});

els.restart.addEventListener("click", restart);

if (hasWon) {
  showWin();
} else {
  renderClue(currentClue);
}
