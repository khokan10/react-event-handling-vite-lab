# Lab: Password Input

## Overview
This React application implements a password input and a submit button with event handlers that track typing changes and mouse hover movements. These event hooks give the security team a clean starting point to add anti-bot detection based on typing cadence and mouse movement.

## Component Tree & Descriptions

```text
└── App
    ├── PasswordInput
    └── SubmitButton
```

- **`App` (`src/components/App.jsx`)**: The root component that renders the page heading, description, and layout container. It connects directly to `PasswordInput` and `SubmitButton` as their parent component.
- **`PasswordInput` (`src/components/PasswordInput.jsx`)**: Renders a controlled `<input type="password">` element. It uses a `handleChange` event handler attached to `onChange` to update its local `password` state and log `"Entering password..."` to the console whenever the user types. Connected to `App` as a child component (sibling of `SubmitButton`).
- **`SubmitButton` (`src/components/SubmitButton.jsx`)**: Renders a `<button>` with the text `"Submit Password"`. It uses `handleEnter` (`onMouseEnter`) to log `"Mouse Entering"` and update its hover state, and `handleLeave` (`onMouseLeave`) to log `"Mouse Exiting"` and reset its hover state. Connected to `App` as a child component (sibling of `PasswordInput`).

## How to Run the Project

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (usually `http://localhost:5173`) and open the browser Developer Tools Console to see the event logs when typing in the password field or hovering over the button.

3. **Run the test suite**
   ```bash
   npm test
   ```
   To run the tests once without watch mode:
   ```bash
   npx vitest run
   ```

## Screenshot

![Password Security Check App](./screenshots/app-preview.png)

## Testing Coverage
Tests are written with Vitest and React Testing Library (`src/__tests__/`) and cover:
- Rendering the password input (`type="password"`) and `"Submit Password"` button
- Mocking `console.log` event handler outputs (`"Entering password..."`, `"Mouse Entering"`, `"Mouse Exiting"`)
- State changes reflected in the DOM (input value updates and `data-hovered` attribute updates)
- Edge cases such as multiple rapid input changes, special characters, clearing input, rapid mouse enter/leave events, and multiple rapid clicks

## Tools and Resources
- **GitHub Repository:** [React Event Handling Vite Lab](https://github.com/learn-co-curriculum/react-event-handling-vite-lab)
- **Event Handling in React:** [React Documentation](https://react.dev/learn/responding-to-events#adding-event-handlers)
