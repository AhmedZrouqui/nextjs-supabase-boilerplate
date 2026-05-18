import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/lib/supabase/database.types";

type StorageClient = Pick<SupabaseClient<Database>, "storage">;

export type UploadFileOptions = {
  allowedMimeTypes?: readonly string[];
  bucket: string;
  cacheControl?: string;
  client: StorageClient;
  file: Blob;
  maxSizeBytes?: number;
  path: string;
  signedUrlExpiresIn?: number;
  upsert?: boolean;
  visibility?: "private" | "public";
};

export type UploadFileResult = {
  path: string;
  publicUrl: string | null;
  signedUrl: string | null;
};

export async function uploadFile({
  allowedMimeTypes,
  bucket,
  cacheControl = "3600",
  client,
  file,
  maxSizeBytes,
  path,
  signedUrlExpiresIn = 60 * 60,
  upsert = false,
  visibility = "private",
}: UploadFileOptions): Promise<UploadFileResult> {
  if (maxSizeBytes && file.size > maxSizeBytes) {
    throw new Error(`File must be ${maxSizeBytes} bytes or smaller.`);
  }

  if (allowedMimeTypes?.length && !allowedMimeTypes.includes(file.type)) {
    throw new Error(`File type must be one of: ${allowedMimeTypes.join(", ")}.`);
  }

  const { error } = await client.storage.from(bucket).upload(path, file, {
    cacheControl,
    contentType: file.type,
    upsert,
  });

  if (error) {
    throw new Error(error.message);
  }

  if (visibility === "public") {
    const { data } = client.storage.from(bucket).getPublicUrl(path);

    return {
      path,
      publicUrl: data.publicUrl,
      signedUrl: null,
    };
  }

  const { data, error: signedUrlError } = await client.storage
    .from(bucket)
    .createSignedUrl(path, signedUrlExpiresIn);

  if (signedUrlError) {
    throw new Error(signedUrlError.message);
  }

  return {
    path,
    publicUrl: null,
    signedUrl: data.signedUrl,
  };
}
