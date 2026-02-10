export function Header() {
  return (
    <header className="bg-[#003d50] border-b-4 border-[#856c2e]">
      <div className="max-w-[1260px] mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white flex items-center justify-center">
            <span className="text-[#003d50] font-black text-xl leading-none">W</span>
          </div>
          <div>
            <span className="text-white font-bold text-lg tracking-tight">
              CORP
            </span>
            <span className="text-[#856c2e] font-bold text-lg ml-1">|</span>
            <span className="text-white/80 text-sm ml-2 hidden sm:inline">
              Funding Tracker
            </span>
          </div>
        </div>
        <nav className="flex items-center gap-6">
          <a
            href="#methodology"
            className="text-white/70 text-sm hover:text-white transition-colors"
          >
            Methodology
          </a>
          <a
            href="https://www.wcorporation.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 text-sm hover:text-white transition-colors"
          >
            About WCorp
          </a>
        </nav>
      </div>
    </header>
  );
}
