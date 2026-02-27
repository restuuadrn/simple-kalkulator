let expression = "";
let history = [];

const expEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const historyList = document.getElementById("historyList");

/* INPUT */
function input(val) {
  expression += val;
  expEl.textContent = expression;
}

/* CLEAR */
function clearAll() {
  expression = "";
  expEl.textContent = "";
  resultEl.textContent = "0";
}

/* DELETE */
function del() {
  expression = expression.slice(0, -1);
  expEl.textContent = expression;
}

/* CALCULATE */
function calculate() {
  try {
    const result = eval(expression);
    resultEl.textContent = result;

    history.push(`${expression} = ${result}`);
    renderHistory();

    expression = result.toString();
  } catch {
    resultEl.textContent = "Error";
  }
}

function clearDisplay() {
  display.value = "";
  justCalculated = false;
}

/* RENDER HISTORY */
function renderHistory() {
  historyList.innerHTML = "";
  history.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    historyList.appendChild(li);
  });
}

/* MENU */
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.onclick = () => {
  menuBtn.classList.toggle("active");
  menu.classList.toggle("active");
};

function showSection(id) {
  document
    .querySelectorAll(".section")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  menu.classList.remove("active");
  menuBtn.classList.remove("active");
}

/* THEME */
function toggleTheme() {
  document.body.classList.toggle("light");
}

/* KEYBOARD */
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if ("0123456789+-*/.".includes(key)) {
    input(key);
    return;
  }

  if (key === "Enter" || key === "=") {
    e.preventDefault();
    calculate();
    return;
  }

  if (key === "Backspace") {
    e.preventDefault();
    del();
    return;
  }

  if (key === "Escape" || key === "Delete") {
    e.preventDefault();
    clearAll();
  }
});

function showSection(id) {
  document
    .querySelectorAll(".section")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  menu.classList.remove("active");
  menuBtn.classList.remove("active");
}
