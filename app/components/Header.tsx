export default function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-black/60 px-5 py-4 text-white shadow-2xl backdrop-blur-xl">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600 text-xl font-black">
            AP
          </div>

          <div>
            <p className="text-sm font-black leading-none">
              ALL PRO
            </p>
            <p className="text-xs font-bold text-gray-400">
              Climate Controls Corp
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-bold text-gray-300 md:flex">
          <a href="#services" className="hover:text-white">
            Services
          </a>
          <a href="#gallery" className="hover:text-white">
            Projects
          </a>
          <a href="#reviews" className="hover:text-white">
            Reviews
          </a>
          <a href="#contact" className="hover:text-white">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:9144794884"
            className="hidden rounded-xl border border-white/20 px-4 py-3 text-sm font-black hover:bg-white hover:text-black md:block"
          >
            914-479-4884
          </a>

          <a
            href="mailto:allproclimatecontrolscorp@gmail.com"
            className="rounded-xl bg-red-600 px-4 py-3 text-sm font-black shadow-lg shadow-red-900/40 hover:bg-red-700"
          >
            Free Estimate
          </a>
        </div>
      </div>
    </header>
  );
}