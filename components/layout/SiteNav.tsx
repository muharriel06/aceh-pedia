import { Bell, Search, User } from "lucide-react";

export default function SiteNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/15 bg-[#16382B]/85 backdrop-blur-xl">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        <a
          href="#tur"
          className="inline-flex min-h-11 items-center text-lg font-extrabold tracking-wider text-white sm:text-xl"
        >
          ACEH <span className="ml-1.5 text-[#F3B562]">PEDIA</span>
        </a>

        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#101613] p-1.5 shadow-lg">
          <a
            href="#kuis"
            className="inline-flex min-h-9 items-center rounded-full bg-white/15 px-3.5 text-xs font-semibold text-white transition hover:bg-white/25 sm:px-4 sm:text-sm"
          >
            Kuis
          </a>
          <a
            href="#tur"
            className="inline-flex min-h-9 items-center rounded-full px-3.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white sm:px-4 sm:text-sm"
          >
            Galeri 3D
          </a>
          <a
            href="#kamus"
            className="inline-flex min-h-9 items-center rounded-full px-3.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white sm:px-4 sm:text-sm"
          >
            Kamus
          </a>
          <a
            href="#kamus"
            aria-label="Cari kosakata di kamus"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#F3B562] hover:text-[#101613]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href="#kuis"
            aria-label="Kuis terbaru"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-[#F3B562]" />
          </a>
          <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 py-1.5 pr-3.5 pl-1.5 backdrop-blur-md">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3B562] text-[#101613]">
              <User className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="text-xs font-bold text-white">Pelajar Aceh</p>
              <p className="text-[10px] text-[#F3B562]">Mode Kuis</p>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
