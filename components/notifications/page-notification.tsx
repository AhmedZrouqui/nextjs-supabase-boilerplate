import { Alert } from "@/components/notifications/alert";

type PageNotificationProps = {
  error?: string;
  message?: string;
};

export function PageNotification({ error, message }: PageNotificationProps) {
  if (error) {
    return (
      <Alert className="mt-6" variant="error">
        {error}
      </Alert>
    );
  }

  if (message) {
    return (
      <Alert className="mt-6" variant="success">
        {message}
      </Alert>
    );
  }

  return null;
}
