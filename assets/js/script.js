const startBtn = document.getElementById("startBtn");
const quizContainer = document.getElementById("quizContainer");
const sidebar = document.getElementById("sidebar");

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const timerEl = document.getElementById("navbar-timer");

let currentQuestion = 0;
let timer;
let timeLeft = 20;

const questions = [
  {
    question: "¿Quién fue el guitarrista de Van Halen?",
    answers: ["Eddie Van Halen", "Slash", "Jimmy Page", "Kirk Hammett"],
    correct: 0,
    band: "Van Halen",
    image: "./assets/img/Van Halen.jfif"
  },
  {
    question: "¿Qué canción de Oasis aparece en la película 'El Efecto Mariposa'?",
    answers: ["Wonderwall", "Don't Look Back in Anger", "Stop Crying Your Heart Out", "Champagne Supernova"],
    correct: 2,
    band: "Oasis",
    image: "./assets/img/Oasis.jfif"

  },
  {
    question: "¿Cuál es el apodo más famoso de Bruce Springsteen?",
    answers: ["The King", "The Boss", "The Bossanova", "The Jester"],
    correct: 1,
    band: "Bruce Springsteen",
    image: "/assets/img/Bruce Springsteen.jfif"
  },
  {
    question: "¿Cómo se llama el último álbum de Queen?",
    answers: ["Innuendo", "Made in Heaven", "The Miracle", "A Kind of Magic"],
    correct: 1,
    band: "Queen",
    image: "/assets/img/Queen.jfif"
  },
  {
    question: "¿Qué Beatle compuso la canción 'Hey Jude'?",
    answers: ["John Lennon", "Paul McCartney", "George Harrison", "Ringo Starr"],
    correct: 1,
    band: "The Beatles",
    image: "/assets/img/The Beatles.jpg"
  },
  {
    question: "¿En qué año fue lanzada la canción 'Separate Ways (Worlds Apart)' de Journey?",
    answers: ["1983", "1981", "1985", "1987"],
    correct: 0,
    band: "Journey",
    image: "/assets/img/Journey.jfif"

  },
  {
    question: "¿Cuál es el álbum más famoso de Faith No More lanzado en 1989?",
    answers: ["The Real Thing", "Angel Dust", "King for a Day... Fool for a Lifetime", "Album of the Year"],
    correct: 1,
    band: "Faith No More",
    image: "/assets/img/Faith no More.jfif"
  },
  {
    question: "¿Quién fue el vocalista principal de The Who?",
    answers: ["Pete Townshend", "Roger Daltrey", "John Entwistle", "Keith Moon"],
    correct: 1,
    band: "The Who",
    image: "./assets/img/The Who.jfif"
  },
  {
    question: "¿Qué banda británica lanzó el álbum 'The Dark Side of the Moon'?",
    answers: ["Queen", "The Who", "Led Zeppelin", "Pink Floyd"],
    correct: 3,
    band: "Pink Floyd",
    image: "./assets/img/Pink Floyd.jfif"
  },
  {
    question: "¿Cuál de estos álbumes de Def Leppard NO fue lanzado en los años 80?",
    answers: ["Hysteria", "Pyromania", "Adrenalize", "On Through the Night"],
    correct: 2,
    band: "Def Leppard",
    image: "/assets/img/Def Leppard.jfif"

  }
];

// --- EVENTO INICIO ---
startBtn.addEventListener("click", () => {
  startBtn.style.display = "none";
  quizContainer.style.display = "block";
  sidebar.style.display = "block";
  showQuestion();
});

// --- FUNCIONES ---
function showQuestion() {
  const q = questions[currentQuestion];

  // Actualizar barra lateral
  document.getElementById("band-name").textContent = q.band;
  document.getElementById("band-image").src = q.image;

  questionEl.textContent = q.question;
  answersEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.style.display = "none";

  // Temporizador
  timeLeft = 20;
  timerEl.textContent = `${timeLeft}s`;
  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      disableButtons();
      answersEl.children[q.correct].classList.add("correct");
      feedbackEl.textContent = "⏰ Se acabó el tiempo!";
      nextBtn.style.display = "inline-block";
    }
  }, 1000);

  // Mostrar respuestas
  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.className = "btn btn-light answer-btn";

    btn.addEventListener("click", () => {
      clearInterval(timer);
      disableButtons();
      if (index === q.correct) {
        btn.classList.add("correct");
        feedbackEl.textContent = "🤘 Correcto!";
      } else {
        btn.classList.add("wrong");
        answersEl.children[q.correct].classList.add("correct");
        feedbackEl.textContent = "❌ Incorrecto";
      }
      nextBtn.style.display = "inline-block";
    });

    answersEl.appendChild(btn);
  });
}

function disableButtons() {
  document.querySelectorAll(".answer-btn").forEach(btn => btn.disabled = true);
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    questionEl.textContent = "🎉 Trivia terminada";
    answersEl.innerHTML = "";
    feedbackEl.textContent = "We will, we will rock you!”";
    nextBtn.style.display = "none";
    timerEl.textContent = "";
    sidebar.style.display = "none";
  }
});
