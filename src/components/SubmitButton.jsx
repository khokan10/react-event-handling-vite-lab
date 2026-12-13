import { useState } from "react";

// SubmitButton Component
// Purpose: Renders the "Submit Password" button and tracks when the mouse
// enters or leaves the button to help with anti-bot mouse movement checks.
// Connected to: Rendered inside the App component (sibling of PasswordInput).
function SubmitButton() {
  // Track whether the user's mouse cursor is currently over the button
  const [isHovered, setIsHovered] = useState(false);

  // Event handler function for when the mouse enters the button area
  function handleEnter() {
    setIsHovered(true);
    console.log("Mouse Entering");
  }

  // Event handler function for when the mouse leaves the button area
  function handleLeave() {
    setIsHovered(false);
    console.log("Mouse Exiting");
  }

  return (
    <button
      type="button"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      data-hovered={isHovered}
    >
      Submit Password
    </button>
  );
}

export default SubmitButton;