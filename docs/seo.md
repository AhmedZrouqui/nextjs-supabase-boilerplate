# SEO

The boilerplate includes a simple SEO foundation for marketing pages and content.

## Included

- Global metadata in `app/layout.tsx`
- OpenGraph and Twitter metadata
- Generated share image at `app/opengraph-image.tsx`
- `app/twitter-image.tsx`
- Automated sitemap at `app/sitemap.ts`
- `app/robots.ts`
- Blog index at `/blog`
- Blog detail pages at `/blog/[slug]`
- Marketing pages at `/features`, `/services`, `/pricing`, `/about`, and `/contact`
- Static blog data in `lib/blog/posts.ts`
- JSON-LD helper in `components/seo/json-ld.tsx`
- Article and SoftwareApplication structured data
- Reusable SEO section component in `components/seo/seo-section.tsx`

## Environment

Set this in production:

```txt
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

The sitemap, robots file, canonical URLs, and structured data use this value.

## Blog Content

The starter uses placeholder posts in `lib/blog/posts.ts`. Replace this with:

- MDX files
- a CMS
- Supabase rows
- static generated content

Keep every post focused on one search intent. Each post should have:

- title
- description
- canonical URL
- date
- category
- keywords
- structured data

## Google Indexing

After deployment:

1. Confirm `https://your-domain.com/sitemap.xml` works.
2. Confirm `https://your-domain.com/robots.txt` points to the sitemap.
3. Submit the sitemap in Google Search Console.
4. Inspect the homepage and key blog posts.
5. Check rendered metadata with a social preview debugger.

## Customization

Replace placeholder titles and descriptions before launch. Avoid generating hundreds of thin AI blog posts. Publish fewer useful pages that match the product's actual audience.
