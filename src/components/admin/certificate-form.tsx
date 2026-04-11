"use client";

import { useActionState } from "react";

import { useI18n } from "@/components/providers/i18n-provider";
import { saveCertificateAction } from "@/app/admin/actions/certificates";
import {
  initialAdminActionState,
  type AdminActionState,
} from "@/lib/forms/action-state";
import type { CertificateRecord, CertificateSelectOption } from "@/lib/types";

type CertificateFormProps = {
  certificateTypes: CertificateSelectOption[];
  issuers: CertificateSelectOption[];
  initialCertificateNo?: string;
  initialRecord?: CertificateRecord | null;
  initialState?: AdminActionState;
};

export function CertificateForm({
  certificateTypes,
  issuers,
  initialCertificateNo,
  initialRecord,
  initialState = initialAdminActionState,
}: CertificateFormProps) {
  const { messages } = useI18n();
  const [state, formAction, isPending] = useActionState(
    saveCertificateAction,
    initialState,
  );

  return (
    <form action={formAction} className="admin-form">
      <input name="id" type="hidden" defaultValue={initialRecord?.id} />
      {state.error ? (
        <p className="admin-error" role="alert">
          {state.error}
        </p>
      ) : null}
      <label className="admin-label">
        <span>{messages.admin.form.certificateNumber}</span>
        <input
          className="admin-input"
          name="certificateNo"
          defaultValue={initialRecord?.certificateNo ?? initialCertificateNo}
          required
        />
      </label>
      <label className="admin-label">
        <span>{messages.admin.form.holderName}</span>
        <input
          className="admin-input"
          name="holderName"
          defaultValue={initialRecord?.holderName}
          required
        />
      </label>
      <label className="admin-label">
        <span>{messages.admin.form.certificateType}</span>
        <select
          className="admin-input"
          name="certificateTypeId"
          defaultValue={initialRecord?.certificateTypeId}
          required
        >
          {certificateTypes.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <label className="admin-label">
        <span>{messages.admin.form.issuer}</span>
        <select
          className="admin-input"
          name="issuerId"
          defaultValue={initialRecord?.issuerId}
          required
        >
          {issuers.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <label className="admin-label">
        <span>{messages.admin.form.status}</span>
        <select
          className="admin-input"
          name="status"
          defaultValue={initialRecord?.status ?? "valid"}
          required
        >
          <option value="valid">{messages.shared.statuses.valid}</option>
          <option value="revoked">{messages.shared.statuses.revoked}</option>
          <option value="suspended">{messages.shared.statuses.suspended}</option>
        </select>
      </label>
      <label className="admin-label">
        <span>{messages.admin.form.issuedDate}</span>
        <input
          className="admin-input"
          name="issuedAt"
          type="date"
          defaultValue={initialRecord?.issuedAt}
          required
        />
      </label>
      <label className="admin-label">
        <span>{messages.admin.form.expiryDate}</span>
        <input
          className="admin-input"
          name="expiresAt"
          type="date"
          defaultValue={initialRecord?.expiresAt ?? ""}
        />
      </label>
      <label className="admin-label">
        <span>{messages.admin.form.attachment}</span>
        <input
          className="admin-input"
          accept=".pdf,image/*"
          name="attachment"
          type="file"
        />
      </label>
      <label className="admin-label">
        <span>{messages.admin.form.notes}</span>
        <textarea
          className="admin-textarea"
          name="notes"
          rows={5}
          defaultValue={initialRecord?.notes ?? ""}
        />
      </label>
      {initialRecord?.attachmentPath ? (
        <p className="admin-page__copy">
          {messages.admin.form.currentAttachment} {initialRecord.attachmentPath}
        </p>
      ) : null}
      <button className="button button--primary" disabled={isPending} type="submit">
        {isPending ? messages.admin.form.saving : messages.admin.form.save}
      </button>
    </form>
  );
}
