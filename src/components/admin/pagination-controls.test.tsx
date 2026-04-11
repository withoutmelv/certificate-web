import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PaginationControls } from "./pagination-controls";

describe("PaginationControls", () => {
  it("still renders the pagination shell for a single page", () => {
    render(
      <PaginationControls
        nextLabel="Next"
        page={1}
        previousLabel="Previous"
        totalPages={1}
      />,
    );

    expect(screen.getByText("1 / 1")).toBeInTheDocument();
    expect(screen.getByText("Previous")).toBeInTheDocument();
    expect(screen.getByText("Next")).toBeInTheDocument();
  });
});
