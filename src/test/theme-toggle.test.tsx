import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ThemeToggle } from "@/components/theme-toggle";

describe("Portfolio theme", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark", "sky");
  });
  afterEach(cleanup);

  it("cycles between dark and sky without combining themes", () => {
    render(<ThemeToggle />);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.classList.contains("sky")).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Switch to sky mode" }));
    expect(document.documentElement.classList.contains("sky")).toBe(true);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.classList.contains("sky")).toBe(false);
  });

  it("remembers the selected sky theme on a later visit", () => {
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to sky mode" }));
    expect(localStorage.getItem("portfolio-theme")).toBe("sky");
    cleanup();
    document.documentElement.classList.remove("sky");
    document.documentElement.classList.add("dark");
    render(<ThemeToggle />);
    expect(document.documentElement.classList.contains("sky")).toBe(true);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("falls back to dark when the removed white theme was saved", () => {
    localStorage.setItem("portfolio-theme", "light");
    document.documentElement.classList.remove("dark");
    render(<ThemeToggle />);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.classList.contains("sky")).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Switch to sky mode" }));
    expect(localStorage.getItem("portfolio-theme")).toBe("sky");
  });
});
