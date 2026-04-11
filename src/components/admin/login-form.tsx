"use client";

import { useActionState } from "react";
import Link from "next/link";

import { useI18n } from "@/components/providers/i18n-provider";
import { loginAction } from "@/app/admin/actions/auth";
import {
  initialAdminActionState,
  type AdminActionState,
} from "@/lib/forms/action-state";

export function LoginForm({
  initialState = initialAdminActionState,
}: {
  initialState?: AdminActionState;
}) {
  const { messages } = useI18n();
  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="admin-login__card">
      <div>
        <p className="hero__eyebrow">{messages.admin.login.eyebrow}</p>
        <h1>{messages.admin.login.title}</h1>
        <p className="admin-login__hint">{messages.admin.login.hint}</p>
      </div>
      {state.error ? (
        <p className="admin-error" role="alert">
          {state.error}
        </p>
      ) : null}
      <label className="admin-label">
        <span>{messages.admin.login.email}</span>
        <input
          className="admin-input"
          defaultValue="test@test.com"
          name="email"
          type="email"
          required
        />
      </label>
      <label className="admin-label">
        <span>{messages.admin.login.password}</span>
        <input
          className="admin-input"
          defaultValue="123456"
          name="password"
          type="password"
          required
        />
      </label>
      <button className="button button--primary" disabled={isPending} type="submit">
        {isPending ? messages.admin.login.submitting : messages.admin.login.submit}
      </button>
      <Link className="button button--secondary admin-login__home-link" href="/">
        {messages.shared.actions.backToHome}
      </Link>
    </form>
  );
}
