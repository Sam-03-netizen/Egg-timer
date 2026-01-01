# Pixel Egg Timer

A pixel-style, interactive egg timer web application built using vanilla HTML, CSS, and JavaScript.  
The project focuses on clean state management, UI transitions, and user experience through visual feedback and animation timing.

---

## Overview

Pixel Egg Timer allows users to select an egg doneness level (soft, medium, hard, extra hard) and runs a corresponding countdown timer.  
Once the timer completes, the application transitions to a completion screen featuring an animated egg crack, persistent yolk, sparkles, and a completion notification.

The project emphasizes:
- UI flow and state transitions
- Animation timing and pacing
- Clean separation of structure, style, and logic

---

## Features

- Multiple egg doneness options with predefined cooking times
- Countdown timer with real-time updates
- Pixel-art inspired user interface
- Screen-based navigation without page reloads
- Completion feedback with sound and animations
- Restart functionality to reset application state
- Responsive layout for desktop and mobile devices

---

## Technical Implementation

### Frontend
- **HTML**: Semantic structure and screen layout
- **CSS**: Pixel UI styling, animations, and responsive design
- **JavaScript**:
  - Timer logic using `setInterval`
  - State-based screen management
  - Animation sequencing using `setTimeout`
  - Audio feedback handling

### Architecture Highlights
- Single-page application logic without frameworks
- Data attributes for mapping egg types to timer durations
- Controlled animation sequencing to improve UX pacing
- Reusable functions for screen transitions and animations

---
## Learning Outcomes

- Improved understanding of UI state management
- Practical experience with animation timing and sequencing
- Better grasp of UX-focused frontend development
- Writing maintainable, readable JavaScript without frameworks

---
## Author

Developed as a frontend mini-project to practice UI design, animation logic, and user-focused interaction.
