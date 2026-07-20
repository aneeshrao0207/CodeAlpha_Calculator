const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const historyList = document.getElementById("historyList");
const themeToggle = document.getElementById("themeToggle");
const clearHistory = document.getElementById("clearHistory");

let expression = "";

const operators = ["+", "-", "*", "/", "%"];

// =========================
// Button Click Events
// =========================

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        switch (value) {

            case "AC":
                clearDisplay();
                break;

            case "⌫":
                backspace();
                break;

            case "=":
                calculate();
                break;

            default:
                appendValue(value);

        }

    });

});

// =========================
// Append Values
// =========================

function appendValue(value) {

    if (expression.length >= 20) return;

    const lastChar = expression.slice(-1);

    // Prevent invalid starting operators
    if (
        expression === "" &&
        ["*", "/", "%"].includes(value)
    ) {
        return;
    }

    // Prevent two operators together
    if (
        operators.includes(value) &&
        operators.includes(lastChar)
    ) {
        return;
    }

    // Prevent multiple decimal points in one number
    if (value === ".") {

        const currentNumber = expression
            .split(/[+\-*/%]/)
            .pop();

        if (currentNumber.includes(".")) {
            return;
        }
    }

    expression += value;
    display.value = expression;

}

// =========================
// Calculate
// =========================

function calculate() {

    if (expression === "") return;

    const lastChar = expression.slice(-1);

    if (operators.includes(lastChar)) {
        return;
    }

    try {

        let result = eval(expression);

        if (!isFinite(result)) {
            throw new Error();
        }

        // Format decimal values
        if (!Number.isInteger(result)) {
            result = parseFloat(result.toFixed(8));
        }

        addHistory(`${expression} = ${result}`);

        expression = result.toString();

        display.value = expression;

    } catch {

        display.value = "Error";
        expression = "";

    }

}

// =========================
// Clear
// =========================

function clearDisplay() {

    expression = "";
    display.value = "";

}

// =========================
// Backspace
// =========================

function backspace() {

    expression = expression.slice(0, -1);
    display.value = expression;

}

// =========================
// History
// =========================

function addHistory(item) {

    const placeholder = document.querySelector(".placeholder");

    if (placeholder) {
        placeholder.remove();
    }

    const li = document.createElement("li");

    li.textContent = item;

    historyList.prepend(li);

}

// =========================
// Clear History
// =========================

clearHistory.addEventListener("click", () => {

    historyList.innerHTML = `
        <li class="placeholder">
            No calculations yet...
        </li>
    `;

});

// =========================
// Keyboard Support
// =========================

document.addEventListener("keydown", (e) => {

    const key = e.key;

    if (
        (key >= "0" && key <= "9") ||
        operators.includes(key) ||
        key === "."
    ) {

        appendValue(key);

    }

    else if (key === "Enter") {

        e.preventDefault();
        calculate();

    }

    else if (key === "Backspace") {

        backspace();

    }

    else if (key === "Escape") {

        clearDisplay();

    }

});

// =========================
// Dark / Light Mode
// =========================

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeToggle.querySelector("i");

    if (document.body.classList.contains("dark")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

});