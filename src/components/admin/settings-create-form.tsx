"use client";

import { useActionState } from "react";

import {
  initialAdminActionState,
  type AdminActionState,
} from "@/lib/forms/action-state";

type SettingsCreateFormProps = {
  action: (
    state: AdminActionState,
    formData: FormData,
  ) => Promise<AdminActionState>;
  buttonLabel: string;
  loadingLabel: string;
  placeholder: string;
  initialState?: AdminActionState;
};

export function SettingsCreateForm({
  action,
  buttonLabel,
  loadingLabel,
  placeholder,
  initialState = initialAdminActionState,
}: SettingsCreateFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="settings-form">
      {state.error ? (
        <p className="admin-error" role="alert">
          {state.error}
        </p>
      ) : null}
      <input
        className="admin-input"
        name="name"
        placeholder={placeholder}
        required
      />
      <button className="button button--primary" disabled={isPending} type="submit">
        {isPending ? loadingLabel : buttonLabel}
      </button>
    </form>
  );
}
