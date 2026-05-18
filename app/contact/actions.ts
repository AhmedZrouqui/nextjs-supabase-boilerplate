"use server";

import { redirect } from "next/navigation";

import { sendEmail } from "@/lib/email/send-email";
import { env } from "@/lib/env/server";
import { notificationUrl } from "@/lib/notifications/redirect";
import { contactSchema } from "@/lib/validation/contact";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function submitContactAction(formData: FormData) {
  const parsed = contactSchema.safeParse({
    company: formData.get("company"),
    email: formData.get("email"),
    message: formData.get("message"),
    name: formData.get("name"),
    subject: formData.get("subject"),
    website: formData.get("website"),
  });

  let redirectTo = "/contact";

  if (!parsed.success) {
    redirectTo = notificationUrl("/contact", {
      error: parsed.error.issues[0]?.message ?? "Check the contact form.",
    });
  } else if (!env.CONTACT_TO_EMAIL) {
    redirectTo = notificationUrl("/contact", {
      error: "CONTACT_TO_EMAIL is not configured.",
    });
  } else {
    const values = parsed.data;

    try {
      const result = await sendEmail({
        html: `
          <h1>New contact request</h1>
          <p><strong>Name:</strong> ${escapeHtml(values.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(values.email)}</p>
          <p><strong>Company:</strong> ${escapeHtml(values.company ?? "Not provided")}</p>
          <p><strong>Subject:</strong> ${escapeHtml(values.subject)}</p>
          <p>${escapeHtml(values.message).replaceAll("\n", "<br />")}</p>
        `,
        replyTo: values.email,
        subject: `Contact request: ${values.subject}`,
        text: [
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          `Company: ${values.company ?? "Not provided"}`,
          `Subject: ${values.subject}`,
          "",
          values.message,
        ].join("\n"),
        to: env.CONTACT_TO_EMAIL,
      });

      redirectTo = result.skipped
        ? notificationUrl("/contact", { error: result.reason })
        : notificationUrl("/contact", {
            message: "Message sent. We will get back to you soon.",
          });
    } catch (error) {
      redirectTo = notificationUrl("/contact", {
        error: error instanceof Error ? error.message : "Unable to send message.",
      });
    }
  }

  redirect(redirectTo);
}
