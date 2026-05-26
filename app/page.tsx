export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Cloud SLA Monitoring
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
          Stop Leaving SLA Credits<br />on the Table
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Cloud Outage Insurance Checker monitors AWS, GCP, and Azure status pages in real-time, parses your SLA terms, and automatically flags when you&apos;re owed service credits.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Claiming Credits &rarr;
        </a>
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-[#8b949e]">
          <span>&#10003; AWS &bull; GCP &bull; Azure</span>
          <span>&#10003; Real-time webhook alerts</span>
          <span>&#10003; Auto SLA parsing</span>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff]/40 rounded-2xl p-8 max-w-sm mx-auto bg-[#161b22]">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$39<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to recover cloud credits automatically.</p>
          <ul className="space-y-3 text-sm mb-8">
            {[
              "Monitor AWS, GCP & Azure",
              "Real-time outage webhooks",
              "Automatic SLA credit detection",
              "Email & Slack notifications",
              "Unlimited cloud accounts",
              "Credit history dashboard"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">&#10003;</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Which cloud providers are supported?</h3>
            <p className="text-[#8b949e] text-sm">We currently monitor AWS, Google Cloud Platform, and Microsoft Azure. More providers are on the roadmap.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How does automatic SLA credit detection work?</h3>
            <p className="text-[#8b949e] text-sm">We parse your provider&apos;s SLA documents and cross-reference outage duration and severity against credit thresholds, then notify you when you qualify.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Do I need to share cloud credentials?</h3>
            <p className="text-[#8b949e] text-sm">No. We only monitor public status pages and your SLA documents. No cloud credentials are ever required.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs pt-8 border-t border-[#30363d]">
        &copy; {new Date().getFullYear()} Cloud Outage Insurance Checker. All rights reserved.
      </footer>
    </main>
  );
}
