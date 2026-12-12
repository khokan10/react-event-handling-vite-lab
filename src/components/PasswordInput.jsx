import { useState } from "react";

// PasswordInput Component
// Purpose: Renders a password input box and tracks when the user types
// so the security team can later measure typing cadence for anti-bot checks.
// Connected to: Rendered inside the App component (sibling of SubmitButton).
function PasswordInput() {
  // Keep track of what the user types into the password field
  const [password, setPassword] = useState("");

  // Event handler function that runs every time the input value changes
  function handleChange(event) {
    const newValue = event.target.value;
    setPassword(newValue);
    console.log("Entering password...");
  }

  return (
    <input
      type="password"
      value={password}
      onChange={handleChange}
      placeholder="Enter your password"
    />
  );
}

export default PasswordInput;