import "../App.css";
import PasswordInput from "./PasswordInput";
import SubmitButton from "./SubmitButton";

// App Component
// Purpose: Root component of the application that displays the password input
// and the submit button together on the page.
// Connected to: Parent component of PasswordInput and SubmitButton.
function App() {
  return (
    <div>
      <h1>Password Security Check</h1>
      <p>Type your password and hover over the button to test the event handlers.</p>
      <div>
        <PasswordInput />
        <SubmitButton />
      </div>
    </div>
  );
}

export default App;
