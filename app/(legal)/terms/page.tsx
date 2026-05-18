export default function TermsPage() {
  return (
    <article className="prose prose-zinc max-w-none">
      <p className="text-sm font-medium text-zinc-500">Legal</p>
      <h1 className="mt-2 text-3xl font-semibold text-zinc-950">
        Terms of Service
      </h1>
      <p className="mt-4 text-sm text-zinc-500">Last updated: May 18, 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-7 text-zinc-700">
        <p>
          This starter includes minimal terms placeholder text. Replace it with
          terms reviewed for your product, pricing, customer type, jurisdiction,
          and risk profile before launching.
        </p>

        <section>
          <h2 className="text-lg font-semibold text-zinc-950">
            Use of the Service
          </h2>
          <p className="mt-2">
            Users must comply with applicable laws and may not misuse,
            interfere with, or attempt to gain unauthorized access to the
            service.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-zinc-950">Accounts</h2>
          <p className="mt-2">
            Users are responsible for maintaining accurate account information
            and protecting access to their account credentials.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-zinc-950">Billing</h2>
          <p className="mt-2">
            If the product uses paid plans, describe subscription terms,
            renewals, cancellations, refunds, taxes, and payment processing.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-zinc-950">Contact</h2>
          <p className="mt-2">Add a monitored support contact before production.</p>
        </section>
      </div>
    </article>
  );
}
