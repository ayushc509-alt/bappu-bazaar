"use client";

import Link from "next/link";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cartItems, updateQuantity } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="flex min-h-full flex-col bg-[#f7faf7]">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Your Cart
            </h2>
            <p className="mt-2 text-zinc-600">
              Review your items before checkout
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="rounded-2xl border border-zinc-100 bg-white p-10 text-center shadow-md">
              <p className="text-lg font-medium text-zinc-700">
                Your cart is empty
              </p>
              <p className="mt-2 text-sm text-zinc-500">
                Add some fresh products from our store!
              </p>
              <Link
                href="/"
                className="mt-6 inline-block rounded-xl bg-green-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700 hover:shadow-md"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <div className="overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-md">
                  <ul className="divide-y divide-zinc-100">
                    {cartItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <h3 className="font-semibold text-zinc-900">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 text-sm text-zinc-500">
                            {item.unit}
                          </p>
                          <p className="mt-1 text-sm text-zinc-600">
                            ¥{item.price} each
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-6 sm:justify-end">
                          <div className="flex items-center rounded-xl border border-zinc-200 bg-zinc-50">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              className="flex h-10 w-10 items-center justify-center rounded-l-xl text-lg font-medium text-green-700 transition-colors hover:bg-green-50"
                              aria-label={`Decrease quantity of ${item.name}`}
                            >
                              −
                            </button>
                            <span className="w-10 text-center text-sm font-semibold text-zinc-900">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="flex h-10 w-10 items-center justify-center rounded-r-xl text-lg font-medium text-green-700 transition-colors hover:bg-green-50"
                              aria-label={`Increase quantity of ${item.name}`}
                            >
                              +
                            </button>
                          </div>
                          <span className="min-w-16 text-right text-base font-bold text-green-700">
                            ¥{item.price * item.quantity}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className="h-fit rounded-2xl border border-zinc-100 bg-white p-6 shadow-md">
                <h3 className="text-lg font-semibold text-zinc-900">
                  Order Total
                </h3>
                <div className="mt-4 flex items-center justify-between border-b border-zinc-100 pb-4">
                  <span className="text-zinc-600">Subtotal</span>
                  <span className="text-xl font-bold text-green-700">
                    ¥{total}
                  </span>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href="/checkout"
                    className="rounded-xl bg-green-600 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700 hover:shadow-md"
                  >
                    Proceed to Checkout
                  </Link>
                  <Link
                    href="/"
                    className="rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-center text-sm font-semibold text-zinc-700 transition-all hover:bg-zinc-50"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
