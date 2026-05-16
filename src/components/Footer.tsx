export function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">

        <div className="text-center md:text-left">
          <h2 className="text-2xl font-medium text-[#E1E0CC] mb-1">Primal</h2>
          <p className="text-gray-500 text-xs sm:text-sm">
            © {new Date().getFullYear()} Primal Fitness. All rights reserved.
          </p>
        </div>

        <nav className="flex gap-6 sm:gap-8">
          {["Instagram", "Twitter", "LinkedIn", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-gray-400 hover:text-primary transition-colors text-xs sm:text-sm"
            >
              {item}
            </a>
          ))}
        </nav>

      </div>
    </footer>
  );
}
