const notes = document.querySelector("#notes");
const tone = document.querySelector("#tone");
const result = document.querySelector("#result");
const generateButton = document.querySelector("#generateButton");
const copyButton = document.querySelector("#copyButton");
const templateButtons = document.querySelectorAll(".template");
const intentValue = document.querySelector("#intentValue");
const riskValue = document.querySelector("#riskValue");
const nextStepValue = document.querySelector("#nextStepValue");
const qualityScore = document.querySelector("#qualityScore");

const templates = {
  contact:
    "Client asked if we can fix the contact form and make the mobile layout cleaner by Friday.",
  deadline:
    "Client wants to add two extra pages, connect the form to email, and asks if it can still be delivered this week.",
  followup:
    "Client has not replied after the last preview. Need a polite follow-up asking for approval or change requests.",
};

generateButton.addEventListener("click", () => {
  updateDraft();
});

copyButton.addEventListener("click", async () => {
  await navigator.clipboard.writeText(result.textContent);
  copyButton.textContent = "Copied";

  window.setTimeout(() => {
    copyButton.textContent = "Copy";
  }, 1400);
});

templateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    templateButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    notes.value = templates[button.dataset.template];
    updateDraft();
  });
});

tone.addEventListener("change", () => {
  updateDraft();
});

notes.addEventListener("input", () => {
  updateAnalysis(notes.value.trim());
});

function buildEmail(noteText, selectedTone) {
  const greeting =
    selectedTone === "friendly" ? "Hi there," : "Hello,";

  const intro =
    selectedTone === "concise"
      ? "Thanks for the details. I can help with this."
      : "Thanks for sharing the details. I reviewed the request and I can help with this task.";

  const nextStep =
    selectedTone === "professional"
      ? "To keep the scope clear, I will review the current issue, confirm the expected result, and deliver a testable fix."
      : "I will check the issue, confirm the expected result, and send back a clean fix you can test.";

  return `${greeting}

${intro}

Request summary:
${noteText}

${nextStep}

Best,
Rafael`;
}

function updateDraft() {
  const noteText = notes.value.trim();
  const selectedTone = tone.value;
  result.textContent = buildEmail(noteText, selectedTone);
  updateAnalysis(noteText);
}

function updateAnalysis(noteText) {
  const lowerText = noteText.toLowerCase();
  const hasDeadline = lowerText.includes("friday") || lowerText.includes("week");
  const hasScopeChange = lowerText.includes("extra") || lowerText.includes("add");
  const isFollowUp = lowerText.includes("approval") || lowerText.includes("follow-up");

  intentValue.textContent = isFollowUp
    ? "Follow-up"
    : hasScopeChange
      ? "Scope change"
      : "Project request";

  riskValue.textContent = hasScopeChange ? "Medium" : "Low";
  nextStepValue.textContent = hasDeadline
    ? "Confirm timeline"
    : isFollowUp
      ? "Request approval"
      : "Confirm scope";

  const score = hasScopeChange ? "88%" : hasDeadline ? "94%" : "91%";
  qualityScore.textContent = `Quality: ${score}`;
}

updateDraft();
