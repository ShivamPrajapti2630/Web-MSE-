const papers = [
  { title: "Step-by-Step Math Reasoning in Small Models", topic: "NLP", summary: "Training compact models to check their own logic." },
  { title: "Detecting Hallucinations in AI Summaries", topic: "Safety", summary: "A simple benchmark to measure factual accuracy." },
  { title: "Predicting Air Quality Shifts with ML", topic: "Science", summary: "Using weather and sensor data for short-term forecasts." },
  { title: "Better Prompts for Code Debugging", topic: "NLP", summary: "Structured error traces help models find bugs faster." }
];

const paperList = document.getElementById("paperList");
const filterBtns = document.querySelectorAll(".filter-btn");

function showPapers(topic) {
  const list = topic === "All" ? papers : papers.filter(p => p.topic === topic);
  paperList.innerHTML = list.map(p => `
    <div class="paper">
      <span class="tag">${p.topic}</span>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
    </div>
  `).join("");
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    showPapers(btn.dataset.topic);
  });
});

// Dark mode toggle
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
});

// Simple form check
const subForm = document.getElementById("subForm");
const msg = document.getElementById("msg");

subForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("emailInput").value.trim();
  msg.textContent = `Subscribed ${email}!`;
  subForm.reset();
});

showPapers("All");