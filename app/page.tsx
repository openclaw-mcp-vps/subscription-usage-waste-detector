export default function Home() {
  const faqs = [
    {
      q: 'Which SaaS tools does SubScan support?',
      a: 'SubScan connects to Slack, Google Workspace, Notion, Zoom, HubSpot, and more via OAuth. New integrations are added monthly.'
    },
    {
      q: 'Is my data secure and compliant?',
      a: 'Yes. SubScan is SOC 2 aligned and built with legal-industry compliance in mind. We read usage metadata only — never your content.'
    },
    {
      q: 'How quickly will I see savings?',
      a: 'Most teams identify actionable downgrade opportunities within 24 hours of connecting their first tool.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          SaaS Waste Detector
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Stop Paying for Features<br />
          <span className="text-[#58a6ff]">Nobody Uses</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          SubScan connects to your business tools, maps real feature usage, and surfaces exact downgrade opportunities — saving finance teams and IT managers thousands per year.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Saving — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for 7-day trial. Cancel anytime.</p>

        {/* Social proof strip */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
          <div>
            <p className="text-2xl font-bold text-white">$4,200</p>
            <p className="text-xs text-[#8b949e] mt-1">avg. annual savings per team</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">30+</p>
            <p className="text-xs text-[#8b949e] mt-1">SaaS integrations</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">24 hrs</p>
            <p className="text-xs text-[#8b949e] mt-1">to first insight</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-2xl bg-[#161b22] p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">per month, billed monthly</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited SaaS integrations',
              'Automated downgrade recommendations',
              'Compliance audit trail (legal-ready)',
              'Weekly waste digest email',
              'Priority support'
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#21262d] rounded-xl bg-[#161b22] p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} SubScan. All rights reserved.
      </footer>
    </main>
  )
}
