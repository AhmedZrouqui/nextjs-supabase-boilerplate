type NotificationParams = {
  error?: string;
  message?: string;
  toast?: string;
  toastType?: "error" | "info" | "success" | "warning";
};

export function notificationUrl(path: string, params: NotificationParams) {
  const [pathname, query = ""] = path.split("?");
  const searchParams = new URLSearchParams(query);

  if (params.error) {
    searchParams.set("error", params.error);
  }

  if (params.message) {
    searchParams.set("message", params.message);
  }

  if (params.toast) {
    searchParams.set("toast", params.toast);
    searchParams.set("toast_type", params.toastType ?? "info");
  }

  const nextQuery = searchParams.toString();

  return nextQuery ? `${pathname}?${nextQuery}` : pathname;
}
