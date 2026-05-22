// =============================================
//  FlipEspañol — App Logic
// =============================================

// ----- 40-word beginner Spanish deck -----
const deck = [
  { spanish: "hola",        english: "hello" },
  { spanish: "adiós",       english: "goodbye" },
  { spanish: "por favor",   english: "please" },
  { spanish: "gracias",     english: "thank you" },
  { spanish: "sí",          english: "yes" },
  { spanish: "no",          english: "no" },
  { spanish: "agua",        english: "water" },
  { spanish: "comida",      english: "food" },
  { spanish: "casa",        english: "house" },
  { spanish: "perro",       english: "dog" },
  { spanish: "gato",        english: "cat" },
  { spanish: "libro",       english: "book" },
  { spanish: "amigo",       english: "friend" },
  { spanish: "familia",     english: "family" },
  { spanish: "madre",       english: "mother" },
  { spanish: "padre",       english: "father" },
  { spanish: "niño",        english: "child" },
  { spanish: "escuela",     english: "school" },
  { spanish: "trabajo",     english: "work" },
  { spanish: "dinero",      english: "money" },
  { spanish: "tiempo",      english: "time / weather" },
  { spanish: "día",         english: "day" },
  { spanish: "noche",       english: "night" },
  { spanish: "bueno",       english: "good" },
  { spanish: "malo",        english: "bad" },
  { spanish: "grande",      english: "big" },
  { spanish: "pequeño",     english: "small" },
  { spanish: "nuevo",       english: "new" },
  { spanish: "viejo",       english: "old" },
  { spanish: "rápido",      english: "fast" },
  { spanish: "lento",       english: "slow" },
  { spanish: "feliz",       english: "happy" },
  { spanish: "triste",      english: "sad" },
  { spanish: "comer",       english: "to eat" },
  { spanish: "beber",       english: "to drink" },
  { spanish: "hablar",      english: "to speak" },
  { spanish: "ir",          english: "to go" },
  { spanish: "ver",         english: "to see" },
  { spanish: "querer",      english: "to want" },
  { spanish: "ayuda",       english: "help" },
];

// ----- Grab DOM elements -----
const flashcard     = document.getElementById('flashcard');
const spanishWord   = document.getElementById('spanish-word');
const englishWord   = document.getElementById('english-word');
const answerButtons = document.getElementById('answer-buttons');
const btnKnown      = document.getElementById('btn-known');
const btnLearning   = document.getElementById('btn-learning');
const progressBar   = document.getElementById('progress-bar');
const knownCount    = document.getElementById('known-count');
const cardCounter   = document.getElementById('card-counter');
const cardArea      = document.getElementById('card-area');
const completionScreen = document.getElementById('completion-screen');
const finalKnown    = document.getElementById('final-known');
const finalLearning = document.getElementById('final-learning');
const completionMsg = document.getElementById('completion-message');
const completionEmoji = document.getElementById('completion-emoji');
const btnRestart    = document.getElementById('btn-restart');

// ----- App state -----
let currentIndex = 0;   // which card we're on
let knownTotal   = 0;   // cards marked "Got it!"
let isFlipped    = false; // whether the card is currently flipped

// ----- Load a card by index -----
function loadCard(index) {
  const card = deck[index];

  // Update the words on the card faces
  spanishWord.textContent = card.spanish;
  englishWord.textContent = card.english;

  // Update the counter label
  cardCounter.textContent = `Card ${index + 1} of ${deck.length}`;

  // Reset flip state
  isFlipped = false;
  flashcard.classList.remove('flipped');
  answerButtons.classList.remove('visible');
}

// ----- Flip the card on click -----
flashcard.addEventListener('click', function () {
  // Only flip if not already flipped
  if (isFlipped) return;

  isFlipped = true;
  flashcard.classList.add('flipped');

  // Show the answer buttons after a short delay (mid-flip feels natural)
  setTimeout(() => {
    answerButtons.classList.add('visible');
  }, 300);
});

// ----- "Got it!" button -----
btnKnown.addEventListener('click', function () {
  knownTotal++;
  updateProgress();
  nextCard();
});

// ----- "Still Learning" button -----
btnLearning.addEventListener('click', function () {
  nextCard();
});

// ----- Move to the next card -----
function nextCard() {
  currentIndex++;

  if (currentIndex >= deck.length) {
    // All cards done — show completion screen
    showCompletion();
  } else {
    loadCard(currentIndex);
  }
}

// ----- Update progress bar and known label -----
function updateProgress() {
  const percentage = (knownTotal / deck.length) * 100;
  progressBar.style.width = percentage + '%';
  knownCount.textContent = `${knownTotal} known`;
}

// ----- Show the completion screen -----
function showCompletion() {
  // Hide the flashcard area
  cardArea.style.display = 'none';

  // Fill in the score
  const learningTotal = deck.length - knownTotal;
  finalKnown.textContent = knownTotal;
  finalLearning.textContent = learningTotal;

  // Personalise the message based on score
  const percentage = (knownTotal / deck.length) * 100;
  if (percentage === 100) {
    completionEmoji.textContent = '🏆';
    completionMsg.textContent = 'Perfect score! You know all 40 words!';
  } else if (percentage >= 70) {
    completionEmoji.textContent = '🎉';
    completionMsg.textContent = 'Great job! Keep practising the rest!';
  } else if (percentage >= 40) {
    completionEmoji.textContent = '💪';
    completionMsg.textContent = 'Good effort — practice makes perfect!';
  } else {
    completionEmoji.textContent = '📚';
    completionMsg.textContent = 'Keep going — you\'ll get there!';
  }

  // Show completion screen
  completionScreen.classList.add('visible');
}

// ----- Restart the deck -----
btnRestart.addEventListener('click', function () {
  // Reset state
  currentIndex = 0;
  knownTotal   = 0;

  // Reset UI
  progressBar.style.width = '0%';
  knownCount.textContent  = '0 known';
  completionScreen.classList.remove('visible');
  cardArea.style.display  = 'flex';

  // Load the first card
  loadCard(0);
});

// ----- Start the app -----
loadCard(0);
