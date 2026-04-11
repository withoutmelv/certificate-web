import * as React from "react";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { I18nProvider } from "@/components/providers/i18n-provider";
import { getMessages } from "@/lib/i18n";
import { LoginForm } from "./login-form";

let mockActionState = { error: null as string | null };

vi.mock("react", async () => {
  const actual = await vi.importActual<typeof React>("react");

  return {
    ...actual,
    useActionState: () => [mockActionState, vi.fn(), false] as const,
  };
});

describe("LoginForm", () => {
  beforeEach(() => {
    mockActionState = { error: null };
  });

  it("renders accessible login inputs", () => {
    render(
      <I18nProvider locale="en" messages={getMessages("en")}>
        <LoginForm />
      </I18nProvider>,
    );

    expect(screen.getByLabelText(/email/i)).toHaveValue("test@test.com");
    expect(screen.getByLabelText(/password/i)).toHaveValue("123456");
    expect(screen.getByText(/test@test.com \/ 123456/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /back to home/i })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("shows an inline error when authentication fails", () => {
    mockActionState = { error: "Invalid email or password." };

    render(
      <I18nProvider locale="en" messages={getMessages("en")}>
        <LoginForm />
      </I18nProvider>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      /invalid email or password/i,
    );
  });

  it("renders Chinese labels when locale is zh", () => {
    render(
      <I18nProvider locale="zh" messages={getMessages("zh")}>
        <LoginForm />
      </I18nProvider>,
    );

    expect(screen.getByText(/后台入口/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/邮箱/i)).toBeInTheDocument();
  });
});
