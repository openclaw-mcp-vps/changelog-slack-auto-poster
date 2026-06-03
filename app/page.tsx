export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Developer Tools
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Auto-post git commits as<br />
          <span className="text-[#58a6ff]">formatted changelogs</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          GitHub webhook that parses conventional commits, groups by feat/fix/breaking, and posts beautiful changelogs to your Slack channels — automatically on every push.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get Started — $15/mo
        </a>
        <div className="mt-10 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left font-mono text-sm">
          <div className="text-[#8b949e] mb-2"># Slack message preview</div>
          <div className="text-[#3fb950] font-semibold mb-1">🚀 Changelog — v2.4.1</div>
          <div className="text-[#58a6ff] mt-3 mb-1">✨ Features</div>
          <div className="text-[#c9d1d9] ml-2">• feat: add dark mode toggle</div>
          <div className="text-[#c9d1d9] ml-2">• feat: support multiple Slack channels</div>
          <div className="text-[#f85149] mt-3 mb-1">🐛 Bug Fixes</div>
          <div className="text-[#c9d1d9] ml-2">• fix: resolve webhook signature mismatch</div>
          <div className="text-[#d29922] mt-3 mb-1">⚠️ Breaking Changes</div>
          <div className="text-[#c9d1d9] ml-2">• breaking: rename config key `repo_id` to `repository`</div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited repositories",
              "Multiple Slack channels",
              "Conventional commit parsing",
              "feat / fix / breaking grouping",
              "GitHub webhook setup guide",
              "Email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-[#c9d1d9]">
                <span className="text-[#3fb950]">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">How does it work?</h3>
            <p className="text-[#8b949e]">You add a GitHub webhook pointing to your hosted endpoint. On each push, commits are parsed using conventional commit patterns and a formatted Slack message is posted to your configured channels.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">What commit format is required?</h3>
            <p className="text-[#8b949e]">Conventional Commits — e.g. <code className="text-[#58a6ff]">feat: add login</code>, <code className="text-[#58a6ff]">fix: crash on startup</code>, <code className="text-[#58a6ff]">breaking: rename API</code>. Non-conforming commits are grouped under "Other".</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Can I post to multiple Slack channels?</h3>
            <p className="text-[#8b949e]">Yes. You can configure different channels per repository — for example, post to #engineering and #product-updates simultaneously.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} Changelog Slack Auto-Poster. All rights reserved.
      </footer>
    </main>
  );
}
