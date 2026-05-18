import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/lib/supabase/database.types";

type StorageClient = Pick<SupabaseClient<Database>, "storage">;

export type DeleteFileOptions = {
  bucket: string;
  client: StorageClient;
  paths: string | string[];
};

export async function deleteFile({
  bucket,
  client,
  paths,
}: DeleteFileOptions) {
  const filePaths = Array.isArray(paths) ? paths : [paths];

  if (!filePaths.length) {
    return;
  }

  const { error } = await client.storage.from(bucket).remove(filePaths);

  if (error) {
    throw new Error(error.message);
  }
}
