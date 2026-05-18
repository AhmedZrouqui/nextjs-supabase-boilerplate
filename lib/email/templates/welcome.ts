type WelcomeEmailInput = {
  name: string;
  dashboardUrl: string;
};

function escapeHtml(value: string) {
  return value.replace(/[<>&"]/g, (character) => {
    const entities: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      '"': "&quot;",
    };

    return entities[character] ?? character;
  });
}

export function renderWelcomeEmail({ name, dashboardUrl }: WelcomeEmailInput) {
  const escapedName = escapeHtml(name);
  const escapedDashboardUrl = escapeHtml(dashboardUrl);

  return {
    subject: "Welcome to Nextjs - Stripe - Supabase",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #18181b;">
        <h1 style="font-size: 24px; margin-bottom: 12px;">Welcome, ${escapedName}</h1>
        <p>Your account is ready. You can now open your dashboard and start building.</p>
        <p style="margin-top: 24px;">
          <a href="${escapedDashboardUrl}" style="display: inline-block; padding: 10px 14px; background: #09090b; color: #ffffff; text-decoration: none; border-radius: 6px;">
            Open dashboard
          </a>
        </p>
      </div>
    `.trim(),
    text: `Welcome, ${name}. Your account is ready. Open your dashboard: ${dashboardUrl}`,
  };
}
