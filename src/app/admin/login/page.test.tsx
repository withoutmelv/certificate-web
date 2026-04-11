import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/admin/login-form", () => ({
  LoginForm: () => <div>LoginForm</div>,
}));

import AdminLoginPage from "./page";

describe("AdminLoginPage", () => {
  it("renders the login shell", async () => {
    render(await AdminLoginPage());

    expect(screen.getByText(/loginform/i)).toBeInTheDocument();
  });
});
