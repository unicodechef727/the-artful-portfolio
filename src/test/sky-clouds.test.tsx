import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SkyClouds } from "@/components/sky-clouds";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("Sky cloud motion", () => {
  it("lets visitors pause and resume cloud movement", () => {
    render(<SkyClouds />);
    expect(screen.getByTestId("sky-clouds")).toHaveAttribute("data-playing", "true");
    fireEvent.click(screen.getByRole("button", { name: "Pause background" }));
    expect(screen.getByTestId("sky-clouds")).toHaveAttribute("data-playing", "false");
    expect(screen.getByTestId("space-background")).toHaveAttribute("data-playing", "false");
    fireEvent.click(screen.getByRole("button", { name: "Play background" }));
    expect(screen.getByTestId("sky-clouds")).toHaveAttribute("data-playing", "true");
    expect(screen.getByTestId("space-background")).toHaveAttribute("data-playing", "true");
  });

  it("does not automatically start with reduced motion", () => {
    const original = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({ ...original(query), matches: true }));
    render(<SkyClouds />);
    expect(screen.getByTestId("sky-clouds")).toHaveAttribute("data-playing", "false");
    expect(screen.getByTestId("space-background")).toHaveAttribute("data-playing", "false");
  });
});