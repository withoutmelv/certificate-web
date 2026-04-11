import { describe, expect, it } from "vitest";

import { demoCertificateRepository } from "./demo-repository";

describe("demoCertificateRepository", () => {
  it("finds a record by certificate number", async () => {
    await expect(
      demoCertificateRepository.getByCertificateNo("CERT-001"),
    ).resolves.toMatchObject({
      holderName: "Ava Chen",
    });
  });

  it("filters the list by search text", async () => {
    await expect(
      demoCertificateRepository.listCertificates({ search: "ming" }),
    ).resolves.toHaveLength(1);
  });

  it("sorts by nearest expiry date first", async () => {
    const records = await demoCertificateRepository.listCertificates({
      sort: "expiry_asc",
    });

    expect(records.map((record) => record.certificateNo)).toEqual([
      "CERT-002",
      "CERT-001",
      "CERT-003",
    ]);
  });

  it("filters the list by derived expired status", async () => {
    await expect(
      demoCertificateRepository.listCertificates({ status: "expired" }),
    ).resolves.toMatchObject([
      {
        certificateNo: "CERT-002",
      },
    ]);
  });

  it("removes archived records from the default admin list", async () => {
    await demoCertificateRepository.archiveCertificate("cert-001");

    await expect(demoCertificateRepository.listCertificates()).resolves.not.toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          certificateNo: "CERT-001",
        }),
      ]),
    );
  });

  it("updates certificate status directly", async () => {
    await demoCertificateRepository.updateCertificateStatus("cert-003", "suspended");

    await expect(
      demoCertificateRepository.getByCertificateNo("CERT-003"),
    ).resolves.toMatchObject({
      status: "suspended",
    });
  });

  it("returns paginated certificate results", async () => {
    const result = await demoCertificateRepository.listCertificatesPage({
      page: 2,
      pageSize: 1,
      sort: "updated_desc",
    });

    expect(result.total).toBeGreaterThanOrEqual(2);
    expect(result.page).toBe(2);
    expect(result.pageSize).toBe(1);
    expect(result.records).toHaveLength(1);
  });
});
