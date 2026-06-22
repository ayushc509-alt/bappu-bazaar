import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ContactPage() {
  return (
    <div className="flex min-h-full flex-col bg-[#fdf6ec]">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#1a5c38] py-16 text-center text-white">
          <h1 className="text-4xl font-extrabold">Contact Us</h1>
          <p className="mt-3 text-green-200 text-base">
            We are here to help — reach out anytime
          </p>
        </section>

        {/* Content */}
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <div className="rounded-3xl bg-white p-10 shadow-md">

            {/* Contact Details */}
            <h2 className="text-2xl font-bold text-zinc-900">
              Get In Touch
            </h2>
            <p className="mt-2 text-zinc-500 text-sm">
              Have a question about an order, product, or delivery? Contact us below.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-center gap-4 rounded-2xl bg-[#fdf6ec] px-6 py-4">
                <span className="text-2xl">📞</span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Phone</p>
                  <p className="mt-1 text-base font-semibold text-zinc-900">+81 90-9860-2153</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-[#fdf6ec] px-6 py-4">
                <span className="text-2xl">📧</span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Email</p>
                  <p className="mt-1 text-base font-semibold text-zinc-900">bappubazaar@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-[#fdf6ec] px-6 py-4">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Location</p>
                  <p className="mt-1 text-base font-semibold text-zinc-900">Tokyo, Japan</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-[#fdf6ec] px-6 py-4">
                <span className="text-2xl">🕐</span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Working Hours</p>
                  <p className="mt-1 text-base font-semibold text-zinc-900">Mon – Sat: 9:00 AM – 7:00 PM</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="mt-10 rounded-2xl bg-[#1a5c38] p-6 text-center">
              <p className="text-white font-semibold text-lg">Prefer WhatsApp?</p>
              <p className="mt-1 text-green-200 text-sm">
                Message us directly for fastest response
              </p>
              <a
                href="https://wa.me/819098602153"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white hover:bg-[#20ba5a] transition-all"
              >
                💬 Chat on WhatsApp
              </a>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}