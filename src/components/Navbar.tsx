import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-card-border bg-card-bg/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-accent-green flex items-center justify-center">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-background"
              >
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                <polyline points="16 7 22 7 22 13" />
              </svg>
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight">
                FX<span className="text-accent-green">Signals</span>
              </span>
              <span className="hidden sm:block text-[10px] text-text-secondary uppercase tracking-widest -mt-1">
                Trading Platform
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-1">
            <Link
              href="/"
              className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-foreground hover:bg-hover-bg rounded-lg transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/signals"
              className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-foreground hover:bg-hover-bg rounded-lg transition-colors"
            >
              Signals
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
