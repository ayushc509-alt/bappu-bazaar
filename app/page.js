"use client";

import Footer from "./components/Footer";
import Header from "./components/Header";
import { useCart } from "./context/CartContext";
import { products } from "./lib/products";

export default function Home() {
  const { addToCart } = useCart();

  return (
    <div className="flex min-h-full flex-col bg-[#fdf6ec]">
      <Header />

      {/* Hero Banner */}
      <section className="relative overflow-hidden min-h-[500px] flex items-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/Banner.png')" }}
        />

        {/* Dark overlay so text is readable */}
        <div className="absolute inset-0 bg-black/55" />



        {/* Content */}
        <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 text-center w-full">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-green-200 mb-6">
            🌿 Fresh from India to Japan
          </span>
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Taste of Home,
            <span className="block text-yellow-300 mt-2">Delivered Fresh</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-green-100 sm:text-lg">
            Authentic Indian groceries — mangoes, rice, spices and more —
            delivered fresh to your door in Japan.
          </p>
          <div className="mt-8 flex justify-center">
          <a 
              href="#products"
              className="rounded-full bg-yellow-400 px-8 py-3 text-sm font-bold text-green-900 shadow-lg transition-all hover:bg-yellow-300 hover:shadow-xl"
            >
              🛒 Shop Now
            </a>
          </div>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L48 50C96 40 192 20 288 15C384 10 480 20 576 28C672 36 768 42 864 38C960 34 1056 20 1152 14C1248 8 1344 12 1392 14L1440 16V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#fdf6ec"/>
          </svg>
        </div>
      </section>

      {/* Products Section */}
      <main className="flex-1" id="products">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
              Fresh Products
            </h2>
            <p className="mt-3 text-zinc-500">
              Handpicked quality groceries from India
            </p>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-green-600" />
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {products.map((product) => (
              <div
                key={product.id}
                className="group overflow-hidden rounded-3xl border border-zinc-100 bg-white shadow-md transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative h-56 overflow-hidden bg-zinc-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-zinc-900">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    {product.quantity}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-2xl font-extrabold text-green-700">
                      ¥{product.price}
                    </p>
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="rounded-full bg-green-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700 hover:shadow-md active:scale-95"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* About Section */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-3xl bg-[#1a5c38] p-10 text-center text-white">
            <h2 className="text-3xl font-bold">About Bappu Bazaar</h2>
            <p className="mx-auto mt-4 max-w-2xl text-green-100 text-base leading-relaxed">
              Bappu Bazaar brings the authentic taste of India to Japan.
              We source the freshest produce — from Kesari mangoes to premium
              Basmati rice — and deliver them straight to your home.
              Quality, freshness, and trust — that is our promise.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}