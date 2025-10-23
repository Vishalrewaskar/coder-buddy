# Simple Calculator

A lightweight, browser‑based calculator built with **HTML, CSS, and vanilla JavaScript**. It provides a clean, responsive UI and a small but functional feature set suitable for learning projects, demos, or quick calculations.

---

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Setup](#setup)
- [Usage](#usage)
- [History Feature](#history)
- [Contributing](#contributing)
- [License](#license)

---

## Features
- **Basic arithmetic**: addition, subtraction, multiplication, and division.
- **Clear** (`C`) to reset the calculator.
- **Delete** (`⌫`) to remove the last entered digit.
- **Decimal support** for fractional numbers.
- **History panel** that shows the last five calculations.
- **Responsive layout** that works on desktop and mobile browsers.
- **Accessible**: ARIA labels on all buttons and a live region for the display.

## Tech Stack
- **HTML5** – Structure and semantic markup.
- **CSS3** – Styling and responsive design.
- **Vanilla JavaScript (ES6+)** – Business logic and UI interaction.

## Setup
No build steps are required. Simply open `index.html` in your browser.

```bash
# Clone the repository (optional)
git clone https://github.com/your-username/simple-calculator.git
cd simple-calculator

# Open in a browser
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows
```

The calculator works out of the box in all modern browsers (Chrome, Firefox, Safari, Edge). No dependencies need to be installed.

## Usage
1. **Enter numbers** by clicking the digit buttons or using your keyboard (if you extend the script).
2. **Select an operation** (`+`, `−`, `×`, `÷`). The current value becomes the *previous* value and the display resets to `0` for the next input.
3. **Enter the second number**.
4. Click **Equals** (`=`) to perform the calculation. The result appears on the display.
5. Use **Clear** (`C`) to reset the calculator to its initial state.
6. Use **Delete** (`⌫`) to erase the last digit of the current number.
7. To view recent calculations, click the **History** button. The panel toggles visibility and shows the last five expressions.

> **Tip**: The calculator handles division by zero gracefully, displaying `Error` and clearing the operation.

## History
The history panel records the last five completed calculations. Each entry shows the expression (e.g., `12 × 3`). Clicking **History** toggles the panel. The panel is hidden by default to keep the interface uncluttered.

## Contributing
Feel free to submit improvements or bug fixes! Here’s a quick workflow:

1. **Fork** the repository.
2. **Create a feature branch**: `git checkout -b feature/your-feature`.
3. **Commit** your changes with a clear message.
4. **Push** to your fork: `git push origin feature/your-feature`.
5. Open a **Pull Request** against the `main` branch.

Please follow the existing coding style and add tests if you add new functionality.

## License
This project is licensed under the MIT License – see the [LICENSE](LICENSE) file for details.

---

*Happy calculating!*