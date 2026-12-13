import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import SubmitButton from "../components/SubmitButton";

beforeEach(() => {
  render(<SubmitButton />);
});

test('displays a button with the text "Submit Password"', () => {
  expect(screen.queryByText(/Submit Password/)).toBeInTheDocument();
});

test("hovering over the button triggers console output", () => {
  console.log = vi.fn();

  const button = screen.queryByText(/Submit Password/);
  fireEvent.mouseEnter(button);

  expect(console.log).toHaveBeenCalled();
  expect(console.log.mock.calls[0][0]).toBe("Mouse Entering");
});

test("removing mouse from the button triggers console output", () => {
  console.log = vi.fn();

  const button = screen.queryByText(/Submit Password/);
  fireEvent.mouseLeave(button);

  expect(console.log).toHaveBeenCalled();
  expect(console.log.mock.calls[0][0]).toBe("Mouse Exiting");
});

test("updates hover state in the DOM when mouse enters and leaves", () => {
  console.log = vi.fn();

  const button = screen.queryByText(/Submit Password/);
  expect(button).toHaveAttribute("data-hovered", "false");

  fireEvent.mouseEnter(button);
  expect(button).toHaveAttribute("data-hovered", "true");

  fireEvent.mouseLeave(button);
  expect(button).toHaveAttribute("data-hovered", "false");
});

test("handles multiple rapid mouse enter and leave events", () => {
  const mockLog = vi.fn();
  console.log = mockLog;

  const button = screen.queryByText(/Submit Password/);
  fireEvent.mouseEnter(button);
  fireEvent.mouseLeave(button);
  fireEvent.mouseEnter(button);
  fireEvent.mouseLeave(button);

  expect(mockLog).toHaveBeenCalledTimes(4);
  expect(mockLog.mock.calls[0][0]).toBe("Mouse Entering");
  expect(mockLog.mock.calls[1][0]).toBe("Mouse Exiting");
  expect(mockLog.mock.calls[2][0]).toBe("Mouse Entering");
  expect(mockLog.mock.calls[3][0]).toBe("Mouse Exiting");
});

test("handles multiple rapid clicks smoothly without errors", () => {
  const mockLog = vi.fn();
  console.log = mockLog;

  const button = screen.queryByText(/Submit Password/);
  fireEvent.click(button);
  fireEvent.click(button);
  fireEvent.click(button);

  expect(button).toBeInTheDocument();
  expect(button).toHaveAttribute("data-hovered", "false");
});
