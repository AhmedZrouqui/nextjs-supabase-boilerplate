import { describe, expect, it } from "vitest";

import { renderWelcomeEmail } from "../../lib/email/templates/welcome";

describe("renderWelcomeEmail", () => {
  it("renders the subject, text, and dashboard link", () => {
    const email = renderWelcomeEmail({
      name: "Ada Lovelace",
      dashboardUrl: "https://example.com/dashboard",
    });

    expect(email.subject).toBe("Welcome to Nextjs - Stripe - Supabase");
    expect(email.text).toContain("Ada Lovelace");
    expect(email.html).toContain("https://example.com/dashboard");
  });

  it("escapes user-provided names in html", () => {
    const email = renderWelcomeEmail({
      name: '<script>alert("x")</script>',
      dashboardUrl: "https://example.com/dashboard",
    });

    expect(email.html).toContain("&lt;script&gt;");
    expect(email.html).not.toContain("<script>");
  });
});
