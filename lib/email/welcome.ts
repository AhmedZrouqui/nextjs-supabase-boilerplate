import { renderWelcomeEmail } from "@/lib/email/templates/welcome";
import { sendEmail } from "@/lib/email/send-email";

type SendWelcomeEmailInput = {
  to: string;
  name: string;
  origin: string;
  userId: string;
};

export async function sendWelcomeEmail({
  to,
  name,
  origin,
  userId,
}: SendWelcomeEmailInput) {
  const email = renderWelcomeEmail({
    name,
    dashboardUrl: `${origin}/dashboard`,
  });

  return sendEmail({
    to,
    subject: email.subject,
    html: email.html,
    text: email.text,
    idempotencyKey: `welcome-${userId}`,
  });
}
