import Header from "../components/Header";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <div className="flex min-h-full flex-col bg-[#fdf6ec]">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#1a5c38] py-16 text-center text-white">
          <h1 className="text-4xl font-extrabold">About Us</h1>
          <p className="mt-3 text-green-200 text-base">
            The story behind Bappu Bazaar
          </p>
        </section>

        {/* Content */}
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <div className="rounded-3xl bg-white p-10 shadow-md">
            <h2 className="text-2xl font-bold text-zinc-900">
              Who We Are
            </h2>
            <p className="mt-4 text-zinc-600 leading-relaxed">
              Bappu Bazaar was born out of a simple desire — to bring the
              authentic taste of India to the Indian community living in Japan.
              We understand how much home-cooked food means, and how hard it
              can be to find the right ingredients far from home.
            </p>
            <p className="mt-4 text-zinc-600 leading-relaxed">
              From the sweetness of Kesari mangoes to the aroma of premium
              Basmati rice, every product we carry is handpicked for quality
              and freshness. We work directly with trusted suppliers to make
              sure you get the best — just like back home.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 text-center">
              <div className="rounded-2xl bg-[#fdf6ec] p-6">
                <p className="text-3xl font-extrabold text-green-700">100%</p>
                <p className="mt-2 text-sm text-zinc-500">Authentic Products</p>
              </div>
              <div className="rounded-2xl bg-[#fdf6ec] p-6">
                <p className="text-3xl font-extrabold text-green-700">🇯🇵</p>
                <p className="mt-2 text-sm text-zinc-500">Based in Japan</p>
              </div>
              <div className="rounded-2xl bg-[#fdf6ec] p-6">
                <p className="text-3xl font-extrabold text-green-700">🌿</p>
                <p className="mt-2 text-sm text-zinc-500">Fresh Every Time</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}