# Typing Speed Test 🧠⌨️

A simple yet professional Typing Speed Test built using **HTML, CSS, and Vanilla JavaScript**.  
It measures typing speed, accuracy, and analyzes common typing mistakes.

---

## 🚀 Features

- ⏱ **Live Timer** (starts on first keystroke)
- ⌨️ **Real-time Character Feedback**
  - Green → correct
  - Red → incorrect
- 📊 **Words Per Minute (WPM)** calculation
- 🎯 **Accuracy (%)** calculation
- 🔥 **Mistake Heatmap**
  - Shows most frequently mistyped characters
- 🔄 **Restart Button**
  - Resets timer, stats, paragraph, and mistakes
- 🚫 Prevents typing beyond paragraph length

---

## 🛠️ Tech Stack

- **HTML** – structure  
- **CSS** – styling and layout  
- **JavaScript (Vanilla)** – logic and interactivity  

No frameworks. No libraries. Pure fundamentals.

---

## 📐 How WPM Is Calculated

WPM = (Total Characters Typed ÷ 5) ÷ Time (in minutes)


> 5 characters = average word length (industry standard)

---

## 🎯 How Accuracy Is Calculated

Accuracy (%) = (Correct Characters ÷ Total Typed Characters) × 100


---

## 🧠 Mistake Heatmap Logic

- Every incorrect character is tracked in an object
- Example:
{ e: 3, a: 1, t: 2 }

- At the end of the test, mistakes are:
- Sorted by frequency
- Displayed to the user for analysis

This feature makes the project **unique and insightful**, not just a basic typing test.

---

## 📁 Project Structure

typing-speed-test/
│
├── index.html
├── style.css
├── script.js
└── README.md
