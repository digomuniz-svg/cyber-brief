import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — Cyber Brief',
  description: 'Privacy Policy for Cyber Brief — how we collect, use, and protect your data.',
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold text-zinc-100">Privacy Policy</h1>
      <p className="mb-8 text-xs uppercase tracking-widest text-zinc-600">Last updated: July 22, 2026</p>

      <div className="space-y-6 text-sm leading-relaxed text-zinc-400">
        <section>
          <h2 className="mb-2 text-base font-semibold text-zinc-200">1. Information We Collect</h2>
          <p>
            When you subscribe to our newsletter, we collect your email address. We also collect
            anonymized analytics data via Google AdSense and Vercel Analytics to improve our service.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-zinc-200">2. How We Use Your Information</h2>
          <p>Your email is used solely to send the Cyber Brief newsletter. We do not sell, rent, or share your personal data with third parties.</p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-zinc-200">3. Google AdSense</h2>
          <p>
            We use Google AdSense to display ads. Google may use cookies to serve ads based on your
            prior visits to this site. You can opt out of personalized advertising at{' '}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-[#00d4ff] underline underline-offset-2">
              adssettings.google.com
            </a>.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-zinc-200">4. Data Storage & Security</h2>
          <p>
            Emails are stored securely in Supabase (PostgreSQL). We take reasonable measures to
            protect your data, but no service is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-zinc-200">5. Your Rights</h2>
          <p>
            You may unsubscribe from the newsletter at any time. To request deletion of your data,
            contact us at{' '}
            <a href="mailto:rocyberbrief@gmail.com" className="text-[#00d4ff] underline underline-offset-2">
              rocyberbrief@gmail.com
            </a>.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-zinc-200">6. Changes to This Policy</h2>
          <p>
            We may update this policy. Changes will be posted on this page with an updated date.
          </p>
        </section>

        <div className="matrix-divider my-8" />

        <p className="text-xs text-zinc-600">
          If you have questions, email{' '}
          <a href="mailto:rocyberbrief@gmail.com" className="text-[#00d4ff] underline underline-offset-2">
            rocyberbrief@gmail.com
          </a>.
        </p>
      </div>
    </main>
  )
}
