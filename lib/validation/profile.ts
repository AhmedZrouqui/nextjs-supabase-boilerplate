import { z } from "zod";

const MAX_AVATAR_SIZE = 2 * 1024 * 1024;
const AVATAR_TYPES = ["image/jpeg", "image/png", "image/webp"];

function getAvatarFile(value: unknown) {
  if (typeof FileList !== "undefined" && value instanceof FileList) {
    return value.item(0);
  }

  return null;
}

export const onboardingSchema = z.object({
  full_name: z.string().trim().min(1, "Full name is required."),
});

export const profileSchema = z.object({
  full_name: z.string().trim().min(1, "Full name is required."),
  avatar: z
    .unknown()
    .optional()
    .refine((value) => {
      const file = getAvatarFile(value);
      return !file || file.size <= MAX_AVATAR_SIZE;
    }, "Avatar must be 2MB or smaller.")
    .refine((value) => {
      const file = getAvatarFile(value);
      return !file || AVATAR_TYPES.includes(file.type);
    }, "Avatar must be a JPG, PNG, or WebP image."),
});

export const passwordSchema = z
  .object({
    current_password: z.string().min(1, "Current password is required."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirm_password: z.string().min(8, "Confirm your new password."),
  })
  .refine((values) => values.password === values.confirm_password, {
    message: "Passwords do not match.",
    path: ["confirm_password"],
  });

export const destructiveAccountActionSchema = z.object({
  current_password: z.string().min(1, "Current password is required."),
  confirmation: z.literal("DELETE", {
    error: "Type DELETE to confirm.",
  }),
});

export const sessionActionSchema = z.object({
  current_password: z.string().min(1, "Current password is required."),
});

export type OnboardingFormValues = z.infer<typeof onboardingSchema>;
export type ProfileFormValues = z.infer<typeof profileSchema>;
export type PasswordFormValues = z.infer<typeof passwordSchema>;
export type DestructiveAccountActionFormValues = z.infer<
  typeof destructiveAccountActionSchema
>;
export type SessionActionFormValues = z.infer<typeof sessionActionSchema>;
