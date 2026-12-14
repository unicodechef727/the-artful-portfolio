import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ThemeToggle } from "@/components/theme-toggle";

describe("Portfolio theme", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark", "sky");
  });
  afterEach(cleanup);

  it("cycles through dark, light, sky and back without combining themes", () => {
    render(<ThemeToggle />);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Switch to sky mode" }));
    expect(document.documentElement.classList.contains("sky")).toBe(true);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.classList.contains("sky")).toBe(false);
  });

  it("remembers the selected light theme on a later visit", () => {
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));
    expect(localStorage.getItem("portfolio-theme")).toBe("light");
    cleanup();
    document.documentElement.classList.add("dark");
    render(<ThemeToggle />);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("remembers the selected sky theme on a later visit", () => {
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));
    fireEvent.click(screen.getByRole("button", { name: "Switch to sky mode" }));
    expect(localStorage.getItem("portfolio-theme")).toBe("sky");
    cleanup();
    document.documentElement.classList.remove("sky");
    document.documentElement.classList.add("dark");
    render(<ThemeToggle />);
    expect(document.documentElement.classList.contains("sky")).toBe(true);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
});