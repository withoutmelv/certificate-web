import { NextRequest, NextResponse } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";

describe("proxy", () => {
  afterEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("redirects unauthenticated admin requests to login when Supabase is enabled", async () => {
    vi.doMock("@/lib/env", () => ({
      hasSupabaseEnv: () => true,
    }));

    vi.doMock("@/lib/supabase/middleware", () => ({
      updateSupabaseSession: vi.fn(async (request: NextRequest) => ({
        response: NextResponse.next({ request }),
        user: null,
      })),
    }));

    const { proxy } = await import("./proxy");
    const response = await proxy(new NextRequest("http://localhost/admin"));

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost/admin/login");
  });

  it("redirects authenticated users away from the login page", async () => {
    vi.doMock("@/lib/env", () => ({
      hasSupabaseEnv: () => true,
    }));

    vi.doMock("@/lib/supabase/middleware", () => ({
      updateSupabaseSession: vi.fn(async (request: NextRequest) => ({
        response: NextResponse.next({ request }),
        user: { id: "user-1" },
      })),
    }));

    const { proxy } = await import("./proxy");
    const response = await proxy(new NextRequest("http://localhost/admin/login"));

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost/admin");
  });
});
