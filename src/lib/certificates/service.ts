import { hasSupabaseEnv } from "@/lib/env";

import { demoCertificateRepository } from "./demo-repository";

export async function getCertificateRepository() {
  if (!hasSupabaseEnv()) {
    return demoCertificateRepository;
  }

  const { supabaseCertificateRepository } = await import(
    "./supabase-repository"
  );
  return supabaseCertificateRepository;
}
