const questions = [
  "Tell me about yourself.",
  "Why should we hire you?",
  "Describe a challenging situation and how you overcame it.",
  "What are your strengths and weaknesses?",
  "Where do you see yourself in 5 years?",
];

let currentQuestionIndex = -1;

function nextQuestion() {
  currentQuestionIndex = (currentQuestionIndex + 1) % questions.length;
  document.getElementById("question").innerText = questions[currentQuestionIndex];
  document.getElementById("feedback").innerText = "";
  document.getElementById("answer").value = "";
}

function submitAnswer() {
  const userAnswer = document.getElementById("answer").value.trim();

  if (!userAnswer) {
    alert("Please enter your answer before submitting.");
    return;
  }

  // Simulated AI feedback (replace with real API call)
  const feedback = simulateAIFeedback(userAnswer);
  document.getElementById("feedback").innerText = feedback;
}

// Simulated AI logic (placeholder for real GPT API)
function simulateAIFeedback(answer) {
  const genericFeedback = [
    "Good start, but try to give more specific examples.",
    "Try to focus more on results and impact.",
    "That’s a strong response! Consider elaborating on your unique contributions.",
    "Make sure to keep your answer concise and structured.",
  ];
  const randIndex = Math.floor(Math.random() * genericFeedback.length);
  return "AI Feedback: " + genericFeedback[randIndex];
}
