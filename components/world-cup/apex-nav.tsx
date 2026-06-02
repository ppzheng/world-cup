import {
  Bell,
  ChevronDown,
  CircleHelp,
  Download,
  Flame,
  Globe2,
  Wallet,
} from "lucide-react";

const navItems = ["Home", "Dashboard", "Trade", "Leaderboard", "Rewards"];

export function ApexNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-apex-line bg-black/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-[1600px] items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex shrink-0 items-center gap-2">
            <div className="grid size-9 place-items-center rounded-full bg-apex-yellow text-sm font-black text-black">
              A
            </div>
            <div className="leading-none">
              <div className="flex items-center gap-2">
                <span className="text-lg font-black tracking-[0.16em] text-apex-yellow">
                  APEX
                </span>
                <span className="hidden text-lg font-black tracking-[0.08em] text-apex-white sm:inline">
                  omni
                </span>
              </div>
              <span className="hidden rounded border border-apex-yellow-soft/60 px-1.5 text-[10px] font-bold text-apex-yellow-soft sm:inline">
                Beta
              </span>
            </div>
          </div>

          <button className="hidden items-center gap-1 text-sm font-bold text-apex-white md:flex">
            Mainnet <ChevronDown size={14} className="text-apex-muted" />
          </button>

          <nav className="hidden items-center gap-5 lg:flex">
            {navItems.map((item) => (
              <a key={item} className="text-sm font-bold text-apex-text transition hover:text-apex-yellow">
                {item}
              </a>
            ))}
            <a className="inline-flex items-center gap-1 text-sm font-bold text-apex-text transition hover:text-apex-yellow">
              Earn <ChevronDown size={14} />
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <IconButton label="Help">
            <CircleHelp size={19} />
          </IconButton>
          <IconButton label="Language">
            <Globe2 size={19} />
          </IconButton>
          <IconButton label="Download" className="hidden sm:grid">
            <Download size={19} />
          </IconButton>
          <IconButton label="Alerts" className="relative hidden sm:grid">
            <Bell size={19} />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-pink-500" />
          </IconButton>
          <button className="hidden min-h-10 items-center gap-2 rounded-full border border-apex-line bg-apex-panel px-3 text-sm font-bold text-apex-white md:flex">
            <Flame size={16} className="text-apex-yellow" />
            <span>ETH</span>
            <ChevronDown size={14} className="text-apex-muted" />
          </button>
          <button className="inline-flex min-h-11 items-center gap-2 rounded-full bg-apex-yellow px-4 text-sm font-black text-black md:px-5">
            <Wallet size={16} />
            <span className="hidden sm:inline">Connect Wallet</span>
            <span className="sm:hidden">Connect</span>
          </button>
        </div>
      </div>
      <nav className="flex gap-5 overflow-x-auto border-t border-apex-line-soft px-4 py-2 md:px-6 lg:hidden">
        {navItems.map((item) => (
          <a
            key={item}
            className="shrink-0 text-sm font-bold text-apex-text transition hover:text-apex-yellow"
          >
            {item}
          </a>
        ))}
        <a className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-apex-text transition hover:text-apex-yellow">
          Earn <ChevronDown size={14} />
        </a>
      </nav>
    </header>
  );
}

function IconButton({
  children,
  label,
  className = "grid",
}: {
  children: React.ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <button
      aria-label={label}
      className={`${className} size-10 place-items-center rounded-full text-apex-text transition hover:bg-apex-panel hover:text-apex-yellow`}
    >
      {children}
    </button>
  );
}
