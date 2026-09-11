import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

function renderPortfolio() {
  return render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
}

afterEach(() => {
  window.localStorage.clear();
  delete document.documentElement.dataset.theme;
});

test("renders the project descriptions on the home route", () => {
  renderPortfolio();

  expect(screen.getByRole("heading", { name: "꽃향기" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "애브리스쿨" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "거래 내역으로 쓰는 일기" })).toBeInTheDocument();
  expect(screen.getAllByText("주요 구현과 기여")).toHaveLength(3);
});

test("switches themes and restores the selection on reload", () => {
  const page = renderPortfolio();
  const button = screen.getByRole("button", { name: "다크 모드" });

  expect(button).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(button);
  expect(button).toHaveAttribute("aria-pressed", "false");
  expect(document.documentElement).toHaveAttribute("data-theme", "light");

  page.unmount();
  renderPortfolio();
  expect(screen.getByRole("button", { name: "다크 모드" })).toHaveAttribute("aria-pressed", "false");
});
