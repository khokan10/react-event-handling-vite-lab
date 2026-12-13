import "@testing-library/jest-dom";
import { render, fireEvent } from "@testing-library/react";
import PasswordInput from "../components/PasswordInput";

let container;

beforeEach(() => {
  container = render(<PasswordInput />).container;
});

test("displays one input", () => {
  const input = container.querySelector("input");
  expect(input).toBeInTheDocument();
  expect(input.tagName).toBe("INPUT");
});

test("displays an input with the right input type", () => {
  const input = container.querySelector("input");
  expect(input.type).toBe("password");
});

test("typing in the input triggers console output", () => {
  console.log = vi.fn();

  const input = container.querySelector("input");
  fireEvent.change(input, { target: { value: "123" } });

  expect(console.log).toHaveBeenCalled();
  expect(console.log.mock.calls[0][0]).toBe("Entering password...");
});

test("updates input value state when the user types", () => {
  console.log = vi.fn();

  const input = container.querySelector("input");
  expect(input.value).toBe("");

  fireEvent.change(input, { target: { value: "mySecret123" } });
  expect(input.value).toBe("mySecret123");
});

test("handles multiple rapid input changes smoothly", () => {
  const mockLog = vi.fn();
  console.log = mockLog;

  const input = container.querySelector("input");
  fireEvent.change(input, { target: { value: "a" } });
  fireEvent.change(input, { target: { value: "ab" } });
  fireEvent.change(input, { target: { value: "abc" } });

  expect(mockLog).toHaveBeenCalledTimes(3);
  expect(input.value).toBe("abc");
});

test("handles clearing input and special characters", () => {
  const mockLog = vi.fn();
  console.log = mockLog;

  const input = container.querySelector("input");
  fireEvent.change(input, { target: { value: "!@#$%^&*()" } });
  expect(input.value).toBe("!@#$%^&*()");

  fireEvent.change(input, { target: { value: "" } });
  expect(input.value).toBe("");
  expect(mockLog).toHaveBeenCalledTimes(2);
});
