# Pricing Page

The boilerplate includes a minimal public pricing page at `/pricing`.

## Plans

- Free: links to the GitHub repository.
- Pro: posts to `/api/stripe/checkout` and uses the configured `STRIPE_PRICE_ID`.

## Customization

Before launching, update:

- Plan names
- Pricing copy
- Feature lists
- Stripe price IDs if you support multiple paid plans
- Refund and cancellation language in `/terms`

Keep the pricing page simple until the product has real packaging.
