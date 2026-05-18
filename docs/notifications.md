# Notifications

The boilerplate includes a small notification pattern without extra dependencies.

## Components

- `components/notifications/alert.tsx`: reusable inline alert component.
- `components/notifications/page-notification.tsx`: maps `message` and `error` search params to page-level alerts.
- `components/notifications/toast-provider.tsx`: client toast provider and `useToast()` hook.
- `components/notifications/url-toast.tsx`: reads `toast` and `toast_type` from the URL and shows a transient toast.

## Server Action Redirect Pattern

For form submissions that return to the same page, redirect with `message` or `error`.

```ts
import { redirect } from "next/navigation";

import { notificationUrl } from "@/lib/notifications/redirect";

redirect(notificationUrl("/settings/profile", {
  message: "Profile updated.",
}));
```

Render the notification near the page heading:

```tsx
<PageNotification error={params.error} message={params.message} />
```

Use this for important form results that should remain visible after navigation.

## Toast Redirect Pattern

For transient feedback, redirect with `toast` and `toast_type`.

```ts
redirect(notificationUrl("/dashboard", {
  toast: "Project created.",
  toastType: "success",
}));
```

`UrlToast` removes the toast params from the URL after showing the toast.

Valid toast types:

- `success`
- `error`
- `warning`
- `info`

## Client Toast Pattern

Client components can call `useToast()`:

```tsx
const { showToast } = useToast();

showToast({
  message: "Copied to clipboard.",
  variant: "success",
});
```

Use client toasts for non-critical UI feedback. Keep server mutation results in redirect-driven notifications so refresh and navigation behavior stays predictable.

## Optional Database Notifications

The starter does not include database-backed notifications by default. If a product needs persistent notifications later:

1. Add a `notifications` table with `user_id`, `type`, `title`, `body`, `read_at`, and `created_at`.
2. Enable RLS with owner-only select/update policies.
3. Insert notifications from Server Actions, Route Handlers, or background jobs.
4. Keep toast notifications separate from persistent notification records.

Do not use the audit log table as a user notification inbox. Audit logs are append-only security records.
