# Forms

Forms use React Hook Form and Zod for client-side validation. Server Actions remain the mutation boundary and repeat critical checks server-side.

## Structure

- `lib/validation/auth.ts`: sign-in and sign-up schemas.
- `lib/validation/profile.ts`: onboarding, profile, avatar upload, password, session, and destructive-account schemas.
- `lib/forms/form-data.ts`: converts validated values to `FormData` for Server Actions.
- `lib/notifications/redirect.ts`: builds redirect URLs with `message`, `error`, or toast params.
- `components/forms/submit-button.tsx`: pending state for native form actions.

## Patterns

Use React Hook Form for user-entered data:

```tsx
const form = useForm<FormValues>({
  resolver: zodResolver(schema),
});
```

After validation succeeds, call the Server Action with `FormData`.

Use `SubmitButton` for native forms that submit directly to Server Actions or Route Handlers, such as sign out, Checkout, and Customer Portal.

Use `PageNotification` near page headings for Server Action redirects that return `message` or `error`.

## Current Forms

- Auth forms
- Onboarding form
- Profile form
- Password update form
- Session revocation forms
- Delete-account form
- Stripe Checkout form
- Stripe Customer Portal form

The avatar upload accepts JPG, PNG, and WebP images up to 2MB. `next.config.ts` sets the Server Action body size limit above 2MB so the form can show the Zod validation error instead of Next.js rejecting the request first.

File uploads should use `lib/storage/upload-file.ts` after client validation and authenticated server checks.

## Rules

- Keep validation schemas in `lib/validation`.
- Validate file type and size on both the client and server.
- Do not trust client validation alone.
- Keep mutation authorization inside Server Actions and Route Handlers.
- Use pending states for every form that can take noticeable time.
