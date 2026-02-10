export function Footer() {
  return (
    <footer className="bg-[#003d50] border-t-4 border-[#856c2e] mt-16">
      <div className="max-w-[1260px] mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white flex items-center justify-center">
                <span className="text-[#003d50] font-black text-base leading-none">W</span>
              </div>
              <span className="text-white font-bold">CORP</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Tracking venture capital investment into all-female-founded teams
              in the United Kingdom. Goal: move the needle from 2% to 3%.
            </p>
          </div>
          <div>
            <h4 className="text-[#856c2e] font-bold text-sm uppercase tracking-wider mb-3">
              Data Sources
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://www.mnai.tech/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  MNAi — UK Company Data
                </a>
              </li>
              <li>
                <a
                  href="https://www.british-business-bank.co.uk/uk-vc-female-founders-report/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  British Business Bank — Investing in Women Code
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[#856c2e] font-bold text-sm uppercase tracking-wider mb-3">
              Methodology
            </h4>
            <p className="text-white/60 text-sm leading-relaxed">
              &ldquo;All-female-founded&rdquo; means 100% of active directors are female.
              VC investment only (angels excluded). Data updated daily via MNAi.
              Baseline 2% from British Business Bank&apos;s Investing in Women Code 2025 report.
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-6 text-center">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} WCorp. Data tracked since January 1, 2026.
          </p>
        </div>
      </div>
    </footer>
  );
}
