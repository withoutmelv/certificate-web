import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getMessages } from "@/lib/i18n";
import { LookupHero } from "./lookup-hero";

describe("LookupHero", () => {
  it("renders the revised homepage content without the old helper copy", () => {
    const messages = getMessages("en");
    const homeMessages = {
      ...messages.public.home,
      companyEyebrow: "About Hualan",
      companyTitle: "Hualan Certification Services Co., Ltd.",
      companyDescription:
        "A professional certification service organization focused on rigorous operating standards and long-cycle trust building.",
      partnersEyebrow: "Partners",
      partnersTitle: "Working alongside accredited institutions across certification ecosystems.",
      partnersDescription:
        "The partner wall introduces representative institutions involved in training, issuance, and review workflows.",
      partners: [
        {
          name: "Northbridge Compliance",
          category: "Issuer",
          description: "Delivers annual safety renewals for regional field teams.",
        },
        {
          name: "Apex Industrial Academy",
          category: "Training Partner",
          description: "Coordinates practical assessments for frontline operations teams.",
        },
        {
          name: "Harbor Risk Group",
          category: "Audit Partner",
          description: "Supports periodic registry reviews and evidence readiness.",
        },
        {
          name: "Silverline Standards Lab",
          category: "Standards Partner",
          description: "Helps align evaluation criteria with current operating requirements.",
        },
      ],
    } as const;

    render(
      <LookupHero messages={homeMessages as never} />,
    );

    expect(
      screen.getByRole("button", { name: /verify certificate/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/public lookup/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/120k\+/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /sign in/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(/hualan certification services co., ltd./i),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/the partner wall introduces representative institutions/i),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/northbridge compliance/i)).toBeInTheDocument();
    expect(
      screen.getAllByRole("heading", { level: 3 }),
    ).toHaveLength(4);
  });
});
