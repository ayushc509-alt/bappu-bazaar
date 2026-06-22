import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ShippingPage() {
  return (
    <div className="flex min-h-full flex-col bg-[#fdf6ec]">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#1a5c38] py-16 text-center text-white">
          <h1 className="text-4xl font-extrabold">Shipping Info</h1>
          <p className="mt-3 text-green-200 text-base">
            Fast and reliable delivery across Japan
          </p>
        </section>

        {/* Content */}
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <div className="rounded-3xl bg-white p-10 shadow-md space-y-8">

            {/* Delivery Times */}
            <div>
              <h2 className="text-2xl font-bold text-zinc-900">
                Delivery Times
              </h2>
              <p className="mt-2 text-zinc-500 text-sm">
                We process all orders within 1 business day.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#fdf6ec] p-6">
                  <p className="text-2xl">🏙️</p>
                  <p className="mt-3 font-semibold text-zinc-900">Tokyo & Surrounding Areas</p>
                  <p className="mt-1 text-sm text-zinc-500">1 – 2 business days</p>
                </div>
                <div className="rounded-2xl bg-[#fdf6ec] p-6">
                  <p className="text-2xl">🗾</p>
                  <p className="mt-3 font-semibold text-zinc-900">Rest of Japan</p>
                  <p className="mt-1 text-sm text-zinc-500">2 – 4 business days</p>
                </div>
              </div>
            </div>

            {/* Shipping Costs */}
            <div>
              <h2 className="text-2xl font-bold text-zinc-900">
                Shipping Costs
              </h2>
              <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-100">
                <table className="w-full text-sm">
                  <thead className="bg-[#1a5c38] text-white">
                    <tr>
                      <th className="px-6 py-3 text-left font-semibold">Order Value</th>
                      <th className="px-6 py-3 text-left font-semibold">Shipping Fee</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    <tr className="bg-white">
                      <td className="px-6 py-4 text-zinc-700">Below ¥3,000</td>
                      <td className="px-6 py-4 text-zinc-700">¥500</td>
                    </tr>
                    <tr className="bg-[#fdf6ec]">
                      <td className="px-6 py-4 font-semibold text-green-700">Above ¥3,000</td>
                      <td className="px-6 py-4 font-semibold text-green-700">FREE 🎉</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Important Notes */}
            <div>
              <h2 className="text-2xl font-bold text-zinc-900">
                Important Notes
              </h2>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3 text-sm text-zinc-600">
                  <span className="mt-0.5 text-green-600">✓</span>
                  Orders placed before 12:00 PM are processed the same day
                </li>
                <li className="flex items-start gap-3 text-sm text-zinc-600">
                  <span className="mt-0.5 text-green-600">✓</span>
                  Fresh produce is packed carefully to maintain quality
                </li>
                <li className="flex items-start gap-3 text-sm text-zinc-600">
                  <span className="mt-0.5 text-green-600">✓</span>
                  You will receive a confirmation call before delivery
                </li>
                <li className="flex items-start gap-3 text-sm text-zinc-600">
                  <span className="mt-0.5 text-green-600">✓</span>
                  Cash on delivery available for Tokyo orders
                </li>
              </ul>
            </div>

            {/* Questions CTA */}
            <div className="rounded-2xl bg-[#1a5c38] p-6 text-center">
              <p className="text-white font-semibold">Questions about your delivery?</p>
              <p className="mt-1 text-green-200 text-sm">Call or WhatsApp us anytime</p>
              <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a
                  href="tel:+819098602153"
                  className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-green-900 hover:bg-green-50 transition-all"
                >
                  📞 Call Us
                </a>
              <a
                  href="https://wa.me/819098602153"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#20ba5a] transition-all"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}