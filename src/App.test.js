import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders page title", () => {
  render(<App />);
  const title = screen.getByTestId("pageTitle");
  expect(title.textContent).toBe("Little Lemon Restaurant");
});