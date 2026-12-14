import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SkillBoard } from "@/components/skill-board";

describe("Skills board", () => {
  afterEach(cleanup);

  it("shows every skill before any filter is applied", () => {
    render(<SkillBoard />);
    expect(screen.getByRole("status").textContent).toBe("53 of 53 skills");
    expect(screen.getAllByRole("listitem")).toHaveLength(53);
  });

  it("keeps only front-end skills when the Front-End filter is checked", () => {
    render(<SkillBoard />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Front-End" }));
    expect(screen.getByRole("status").textContent).toBe("13 of 53 skills");
    expect(screen.getAllByRole("listitem")).toHaveLength(13);
    expect(screen.getByText("React")).toBeTruthy();
    expect(screen.queryByText("Docker")).toBeNull();
  });

  it("narrows the board to skills matching the search text", () => {
    render(<SkillBoard />);
    fireEvent.change(screen.getByPlaceholderText("Search by name"), {
      target: { value: "react" },
    });
    expect(screen.getByRole("status").textContent).toBe("1 of 53 skills");
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("React")).toBeTruthy();
  });

  it("says so when nothing matches the search", () => {
    render(<SkillBoard />);
    fireEvent.change(screen.getByPlaceholderText("Search by name"), {
      target: { value: "cobol" },
    });
    expect(screen.getByRole("status").textContent).toBe("0 of 53 skills");
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    expect(screen.getByText(/No skills match/)).toBeTruthy();
  });
});
