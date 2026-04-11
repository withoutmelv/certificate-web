export function createCertificateNumber() {
  return `CERT-${crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()}`;
}
