# File Storage

Supabase Storage helpers live in `lib/storage`.

## Helpers

- `lib/storage/upload-file.ts`: validates file size and MIME type, uploads to a bucket, and returns a public URL or signed URL.
- `lib/storage/delete-file.ts`: deletes one or more files from a bucket.

Use these helpers from Server Actions or Route Handlers after verifying the authenticated user.

## Public Buckets

Use public buckets for files that are safe to render without authorization checks, such as avatars or public logos.

The `avatars` bucket is public:

- bucket: `avatars`
- max size: 2MB
- MIME types: `image/jpeg`, `image/png`, `image/webp`
- path convention: `{user_id}/avatar.{ext}`
- writes are restricted to the authenticated user's folder
- reads are public

For public buckets, call `uploadFile()` with:

```ts
await uploadFile({
  bucket: "avatars",
  client: supabase,
  file,
  path: `${user.id}/avatar.jpg`,
  visibility: "public",
  upsert: true,
});
```

## Private Buckets

Use private buckets for documents, exports, customer files, or any file that should require authorization before access.

For private buckets:

- keep `public = false`
- write RLS policies for owner access
- return signed URLs from server code
- keep signed URL expirations short

For private buckets, call `uploadFile()` with:

```ts
await uploadFile({
  bucket: "documents",
  client: supabase,
  file,
  path: `${user.id}/${fileName}`,
  signedUrlExpiresIn: 60 * 10,
  visibility: "private",
});
```

## Signed URLs

Signed URLs are temporary links for private files. Generate them only after checking the current user can access the file. Do not store signed URLs permanently in the database because they expire.

Store the storage path instead:

```txt
user_id/report.pdf
```

Then generate a signed URL when rendering or downloading.

## Max File Size

Enforce upload limits in three places:

1. Client form validation for fast feedback.
2. Server helper or Server Action validation for security.
3. Supabase bucket `file_size_limit` for storage-level enforcement.

If the file is uploaded through a Server Action, keep `next.config.ts` `serverActions.bodySizeLimit` higher than the product upload limit so the app can show its validation message.

## MIME Validation

Validate MIME types on both the client and server. Also set `allowed_mime_types` on the Supabase bucket.

Do not rely on file extensions alone.

## RLS And Storage Policies

Storage policies live on `storage.objects`. A common owner-only write policy checks the first path segment:

```sql
with check (
  bucket_id = 'documents'
  and (storage.foldername(name))[1] = auth.uid()::text
);
```

Use the same path convention in app code and policies. For user-owned files, prefer:

```txt
{user_id}/{file_name}
```

Admin cleanup flows may use `SUPABASE_SERVICE_ROLE_KEY`, but regular application uploads should use the authenticated Supabase client so storage RLS stays active.
