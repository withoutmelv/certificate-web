import { render, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const listCertificatesPage = vi.fn();

vi.mock("@/lib/certificates/service", () => ({
  getCertificateRepository: async () => ({
    listCertificatesPage,
  }),
}));

import AdminCertificatesPage from "./page";

describe("AdminCertificatesPage", () => {
  beforeEach(() => {
    listCertificatesPage.mockReset();
    listCertificatesPage.mockResolvedValue({
      records: [],
      page: 1,
      pageSize: 10,
      total: 0,
      totalPages: 0,
    });
  });

  it("forwards search params and page to the repository query", async () => {
    render(
      await AdminCertificatesPage({
        searchParams: Promise.resolve({
          search: "ava",
          status: "revoked",
          sort: "expiry_asc",
          page: "2",
        }),
      }),
    );

    expect(listCertificatesPage).toHaveBeenCalledWith({
      search: "ava",
      status: "revoked",
      sort: "expiry_asc",
      page: 2,
      pageSize: 10,
    });
  });

  it("renders filter controls for search and status", async () => {
    const view = render(
      await AdminCertificatesPage({
        searchParams: Promise.resolve({}),
      }),
    );

    const queries = within(view.container);

    expect(queries.getByLabelText(/search certificates/i)).toBeInTheDocument();
    expect(queries.getByLabelText(/filter by status/i)).toBeInTheDocument();
    expect(queries.getByLabelText(/sort certificates/i)).toBeInTheDocument();
  });
});
