# ZenFocus | Minimalist Pomodoro Timer

ZenFocus is a premium, high-aesthetic productivity tool designed for deep work and focus. Built with pure HTML, CSS, and Vanilla JavaScript, it offers a distraction-free environment with a modern "Glassmorphism" design.

## ✨ Features

- **Premium UI**: Sleek dark mode with animated background blobs and glassmorphism effects.
- **Three Work Modes**:
  - **Focus (25m)**: For deep work sessions.
  - **Short Break (5m)**: Quick refresh.
  - **Long Break (15m)**: Extended recovery.
- **Session Counter**: Automatically tracks how many focus sessions you've completed.
- **Smart Logic**: Time starts/pauses with a single click, and browser tab title updates in real-time.
- **Fully Responsive**: Optimized for both desktop and mobile screens.

## 📂 Project Structure

- `index.html`: Semantic HTML5 structure and SEO optimization.
- `style.css`: Custom CSS variables, animations, and layout.
- `app.js`: Clean Vanilla JS for timer logic and UI state management.

## 🚀 How to Use

1. Clone or download this project.
2. Open `index.html` in any web browser.
3. Choose your mode and hit **Start** to begin focusing.

## 🛠️ Customization

You can easily change the durations by modifying the `modes` object in `app.js`:

```javascript
const modes = {
    pomodoro: 25,
    shortBreak: 5,
    longBreak: 15
};
```

---
*Created with ❤️ for better productivity.*
