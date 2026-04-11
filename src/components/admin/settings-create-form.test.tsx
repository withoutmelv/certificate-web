import * as React from "react";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { SettingsCreateForm } from "./settings-create-form";

let mockActionState = { error: null as string | null };

vi.mock("react", async () => {
  const actual = await vi.importActual<typeof React>("react");

  return {
    ...actual,
    useActionState: () => [mockActionState, vi.fn(), false] as const,
  };
});

describe("SettingsCreateForm", () => {
  beforeEach(() => {
    mockActionState = { error: null };
  });

  it("shows an inline error when creation fails", () => {
    mockActionState = { error: "Name is required." };

    render(
      <SettingsCreateForm
        action={async () => ({ error: null })}
        buttonLabel="Add Type"
        placeholder="Add a certificate type"
      />,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(/name is required/i);
  });
});
