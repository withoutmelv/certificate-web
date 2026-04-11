import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const listCertificates = vi.fn();
const listCertificatesPage = vi.fn();

vi.mock("@/lib/certificates/service", () => ({
  getCertificateRepository: async () => ({
    listCertificates,
    listCertificatesPage,
  }),
}));

import AdminDashboardPage from "./page";

describe("AdminDashboardPage", () => {
  afterEach(() => {
    cleanup();
  });

  beforeEach(() => {
    listCertificates.mockReset();
    listCertificatesPage.mockReset();
    listCertificates.mockResolvedValue([
      {
        id: "1",
        certificateNo: "CERT-001",
        holderName: "Ava Chen",
        certificateTypeName: "Working at Height",
        certificateTypeId: "type-1",
        issuerName: "Acme Safety",
        issuerId: "issuer-1",
        status: "valid",
        issuedAt: "2025-01-10",
        expiresAt: "2026-04-20",
        attachmentPath: null,
        notes: null,
        archivedAt: null,
        updatedAt: "2026-04-09T00:00:00.000Z",
      },
      {
        id: "2",
        certificateNo: "CERT-002",
        holderName: "Noah Park",
        certificateTypeName: "Electrical Safety",
        certificateTypeId: "type-2",
        issuerName: "Northwind Training",
        issuerId: "issuer-2",
        status: "revoked",
        issuedAt: "2025-01-10",
        expiresAt: "2027-04-20",
        attachmentPath: null,
        notes: null,
        archivedAt: null,
        updatedAt: "2026-04-08T00:00:00.000Z",
      },
    ]);
    listCertificatesPage.mockResolvedValue({
      records: [],
      page: 1,
      pageSize: 5,
      total: 0,
      totalPages: 0,
    });
  });

  it("forwards dashboard panel pagination params", async () => {
    render(
      await AdminDashboardPage({
        searchParams: Promise.resolve({
          recentPage: "2",
          expiringPage: "3",
        }),
      }),
    );

    expect(listCertificatesPage).toHaveBeenNthCalledWith(1, {
      page: 2,
      pageSize: 10,
      sort: "updated_desc",
    });
    expect(listCertificatesPage).toHaveBeenNthCalledWith(2, {
      page: 3,
      pageSize: 10,
      sort: "expiry_asc",
      window: "expiring_soon",
    });
  });

  it("renders recent updates and expiring soon sections", async () => {
    listCertificatesPage
      .mockResolvedValueOnce({
        records: [
          {
            id: "1",
            certificateNo: "CERT-001",
            holderName: "Ava Chen",
            certificateTypeName: "Working at Height",
            certificateTypeId: "type-1",
            issuerName: "Acme Safety",
            issuerId: "issuer-1",
            status: "valid",
            issuedAt: "2025-01-10",
            expiresAt: "2026-04-20",
            attachmentPath: null,
            notes: null,
            archivedAt: null,
            updatedAt: "2026-04-09T00:00:00.000Z",
          },
        ],
        page: 1,
        pageSize: 10,
        total: 1,
        totalPages: 1,
      })
      .mockResolvedValueOnce({
        records: [
          {
            id: "1",
            certificateNo: "CERT-001",
            holderName: "Ava Chen",
            certificateTypeName: "Working at Height",
            certificateTypeId: "type-1",
            issuerName: "Acme Safety",
            issuerId: "issuer-1",
            status: "valid",
            issuedAt: "2025-01-10",
            expiresAt: "2026-04-20",
            attachmentPath: null,
            notes: null,
            archivedAt: null,
            updatedAt: "2026-04-09T00:00:00.000Z",
          },
        ],
        page: 1,
        pageSize: 10,
        total: 1,
        totalPages: 1,
      });

    render(await AdminDashboardPage({ searchParams: Promise.resolve({}) }));

    expect(screen.getAllByText(/recently updated/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/expiring soon/i)).toHaveLength(2);
    expect(screen.getAllByText(/ava chen/i).length).toBeGreaterThanOrEqual(1);
  });
});
