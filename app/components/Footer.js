export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">

      {/* Main Footer */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">

          {/* Brand */}
          <div>
            <h3 className="text-xl font-extrabold text-white">Bappu Bazaar</h3>
            <p className="mt-2 text-sm text-zinc-400">
              Japan's Freshest Indian Groceries
            </p>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
              Bringing authentic Indian flavours straight to your door in Japan.
              Fresh, trusted, and delivered with care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-zinc-400">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2">
              <li><a href="/" className="text-sm text-zinc-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="#products" className="text-sm text-zinc-300 hover:text-white transition-colors">Products</a></li>
              <li><a href="/about" className="text-sm text-zinc-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/shipping" className="text-sm text-zinc-300 hover:text-white transition-colors">Shipping</a></li>
              <li><a href="/contact" className="text-sm text-zinc-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-zinc-400">
              Contact Us
            </h4>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-2 text-sm text-zinc-300">
                📍 Tokyo, Japan
              </li>
              <li className="flex items-center gap-2 text-sm text-zinc-300">
                📧 bappubazaar@gmail.com
              </li>
              <li className="flex items-center gap-2 text-sm text-zinc-300">
                📞 +81 90-9860-2153
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-800 py-4 text-center">
        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} Bappu Bazaar. All rights reserved.
        </p>
      </div>

    </footer>
  );
}