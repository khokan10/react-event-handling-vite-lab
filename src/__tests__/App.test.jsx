import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import App from "../components/App";

test("renders both PasswordInput and SubmitButton inside App", () => {
  const { container } = render(<App />);

  const input = container.querySelector('input[type="password"]');
  const button = screen.getByText(/Submit Password/);

  expect(input).toBeInTheDocument();
  expect(button).toBeInTheDocument();
});
