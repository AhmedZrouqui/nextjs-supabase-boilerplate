export default function PrivacyPage() {
  return (
    <article className="prose prose-zinc max-w-none">
      <p className="text-sm font-medium text-zinc-500">Legal</p>
      <h1 className="mt-2 text-3xl font-semibold text-zinc-950">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-zinc-500">Last updated: May 18, 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-7 text-zinc-700">
        <p>
          This starter includes a minimal privacy policy placeholder. Replace it
          with policy text reviewed for your product, jurisdiction, vendors, and
          data processing practices before launching.
        </p>

        <section>
          <h2 className="text-lg font-semibold text-zinc-950">
            Information We Collect
          </h2>
          <p className="mt-2">
            The application may collect account information such as name, email
            address, authentication data, billing identifiers, and product usage
            data needed to operate the service.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-zinc-950">
            How We Use Information
          </h2>
          <p className="mt-2">
            Information is used to provide the service, authenticate users,
            process billing, send transactional emails, secure the application,
            and improve product reliability.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-zinc-950">
            Service Providers
          </h2>
          <p className="mt-2">
            This boilerplate is prepared for Supabase, Stripe, and Resend. Your
            final policy should describe the actual providers your product uses.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-zinc-950">Contact</h2>
          <p className="mt-2">
            Add a monitored privacy contact email before production.
          </p>
        </section>
      </div>
    </article>
  );
}
