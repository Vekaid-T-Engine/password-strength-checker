"use strict";

const passwordInput = document.querySelector("#password");
const toggleButton = document.querySelector("#toggle-visibility");
const clearButton = document.querySelector("#clear-button");
const strengthLabel = document.querySelector("#strength-label");
const strengthMessage = document.querySelector("#strength-message");
const strengthMeter = document.querySelector("#strength-meter");
const meterFill = document.querySelector("#meter-fill");
const recommendationList = document.querySelector("#recommendation-list");

const commonPatterns = [
  "password",
  "qwerty",
  "123456",
  "letmein",
  "admin",
  "welcome"
];

function hasSequence(password) {
  for (let start = 0; start <= password.length - 4; start += 1) {
    const direction = password.charCodeAt(start + 1) - password.charCodeAt(start);

    if (direction !== 1 && direction !== -1) {
      continue;
    }

    let sequenceLength = 2;
    while (
      start + sequenceLength < password.length &&
      password.charCodeAt(start + sequenceLength) -
        password.charCodeAt(start + sequenceLength - 1) === direction
    ) {
      sequenceLength += 1;
    }

    if (sequenceLength >= 4) {
      return true;
    }
  }

  return false;
}

function hasRepeatedCharacters(password) {
  return /(.)\1{3,}/u.test(password);
}

function getPasswordChecks(password) {
  const lowerPassword = password.toLowerCase();
  const containsCommonPattern = commonPatterns.some((pattern) =>
    lowerPassword.includes(pattern)
  );

  const characterTypes = [
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /\d/.test(password),
    /[^a-zA-Z0-9]/.test(password)
  ].filter(Boolean).length;

  return {
    isLongEnough: password.length >= 16,
    hasVariety: characterTypes >= 3,
    avoidsCommonPattern: !containsCommonPattern,
    avoidsPredictableRuns: !hasSequence(password) && !hasRepeatedCharacters(password),
    containsCommonPattern,
    hasPredictableRun: hasSequence(password) || hasRepeatedCharacters(password),
    characterTypes
  };
}

function getScore(password, checks) {
  let score = 0;

  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;
  if (checks.characterTypes >= 2) score += 1;
  if (checks.characterTypes >= 3) score += 1;
  if (checks.avoidsCommonPattern && checks.avoidsPredictableRuns) score += 1;

  if (checks.containsCommonPattern) score -= 2;
  if (checks.hasPredictableRun) score -= 1;

  return Math.max(0, Math.min(5, score));
}

function renderRecommendations(checks) {
  const recommendations = [
    {
      text: "Use at least 16 characters for an important account.",
      done: checks.isLongEnough
    },
    {
      text: "Use a mix of character types, or choose a long, memorable passphrase.",
      done: checks.hasVariety
    },
    {
      text: "Avoid common words and password patterns.",
      done: checks.avoidsCommonPattern
    },
    {
      text: "Avoid predictable sequences and repeated characters.",
      done: checks.avoidsPredictableRuns
    }
  ];

  recommendationList.replaceChildren();

  for (const recommendation of recommendations) {
    const item = document.createElement("li");
    item.textContent = recommendation.text;
    item.className = recommendation.done ? "done" : "pending";
    recommendationList.append(item);
  }
}

function updateChecker() {
  const password = passwordInput.value;

  if (password.length === 0) {
    strengthLabel.textContent = "Not checked";
    strengthMessage.textContent = "Enter a password to see feedback.";
    strengthMeter.setAttribute("aria-valuenow", "0");
    meterFill.style.width = "0%";
    meterFill.style.backgroundColor = "#8b93a5";
    recommendationList.replaceChildren();
    return;
  }

  const checks = getPasswordChecks(password);
  const score = getScore(password, checks);
  const levels = [
    { label: "Very weak", color: "#c73645" },
    { label: "Weak", color: "#e06a3b" },
    { label: "Fair", color: "#c18a19" },
    { label: "Good", color: "#4b8b45" },
    { label: "Strong", color: "#16804a" },
    { label: "Very strong", color: "#08764b" }
  ];
  const level = levels[score];

  let message = "A longer, unique password is generally harder to guess.";
  if (checks.containsCommonPattern) {
    message = "This contains a common password pattern. Choose something less predictable.";
  } else if (checks.hasPredictableRun) {
    message = "Repeated characters or a sequence can make a password easier to guess.";
  } else if (!checks.isLongEnough) {
    message = "Try making it longer. Length is one of the most useful improvements.";
  } else if (score >= 4) {
    message = "Good progress. Use a unique password for every account.";
  }

  strengthLabel.textContent = level.label;
  strengthLabel.style.color = level.color;
  strengthMessage.textContent = message;
  strengthMeter.setAttribute("aria-valuenow", String(score));
  meterFill.style.width = `${(score / 5) * 100}%`;
  meterFill.style.backgroundColor = level.color;

  renderRecommendations(checks);
}

passwordInput.addEventListener("input", updateChecker);

toggleButton.addEventListener("click", () => {
  const willShow = passwordInput.type === "password";
  passwordInput.type = willShow ? "text" : "password";
  toggleButton.textContent = willShow ? "Hide" : "Show";
  toggleButton.setAttribute("aria-pressed", String(willShow));
  passwordInput.focus();
});

clearButton.addEventListener("click", () => {
  passwordInput.value = "";
  passwordInput.type = "password";
  toggleButton.textContent = "Show";
  toggleButton.setAttribute("aria-pressed", "false");
  updateChecker();
  passwordInput.focus();
});
