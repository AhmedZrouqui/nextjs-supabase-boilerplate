export function toFormData(values: Record<string, string | undefined | null>) {
  const formData = new FormData();

  Object.entries(values).forEach(([key, value]) => {
    formData.set(key, value ?? "");
  });

  return formData;
}
