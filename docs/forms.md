# Forms

Forms use React Hook Form and Zod for client-side validation. Server Actions remain the mutation boundary and repeat critical checks server-side.

## Structure

- `lib/validation/auth.ts`: sign-in and sign-up schemas.
- `lib/validation/profile.ts`: onboarding, profile, avatar upload, and password schemas.
- `lib/forms/form-data.ts`: converts validated values to `FormData` for Server Actions.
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

## Current Forms

- Auth forms
- Onboarding form
- Profile form
- Password update form
- Stripe Checkout form
- Stripe Customer Portal form

The avatar upload accepts JPG, PNG, and WebP images up to 2MB. `next.config.ts` sets the Server Action body size limit above 2MB so the form can show the Zod validation error instead of Next.js rejecting the request first.

## Rules

- Keep validation schemas in `lib/validation`.
- Validate file type and size on both the client and server.
- Do not trust client validation alone.
- Keep mutation authorization inside Server Actions and Route Handlers.
- Use pending states for every form that can take noticeable time.
