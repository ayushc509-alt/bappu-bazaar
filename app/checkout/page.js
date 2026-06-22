"use client";

import Link from "next/link";
import { useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useCart } from "../context/CartContext";

const inputClassName =
  "w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100";

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
  });

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setOrderPlaced(true);
    clearCart();
  }

  return (
    <div className="flex min-h-full flex-col bg-[#f7faf7]">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Checkout
            </h2>
            <p className="mt-2 text-zinc-600">
              Enter your delivery details to complete your order
            </p>
          </div>

          {orderPlaced ? (
            <div className="rounded-2xl border border-green-200 bg-white p-10 text-center shadow-md">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="h-7 w-7 text-green-700"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m4.5 12.75 6 6 9-13.5"
                  />
                </svg>
              </div>
              <p className="text-lg font-semibold text-green-800">
                Thank you! Your order has been placed. Bappu Bazaar will contact
                you shortly.
              </p>
              <Link
                href="/"
                className="mt-6 inline-block rounded-xl bg-green-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700 hover:shadow-md"
              >
                Back to Shop
              </Link>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="rounded-2xl border border-zinc-100 bg-white p-10 text-center shadow-md">
              <p className="text-lg font-medium text-zinc-700">
                Your cart is empty. Add items before checking out.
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
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-md sm:p-8 lg:col-span-2"
              >
                <h3 className="text-lg font-semibold text-zinc-900">
                  Delivery Details
                </h3>
                <p className="mt-1 text-sm text-zinc-500">
                  We&apos;ll use this information to deliver your order
                </p>

                <div className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-2 block text-sm font-medium text-zinc-700"
                    >
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={form.fullName}
                      onChange={handleChange}
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-zinc-700"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="Enter your phone number"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="address"
                      className="mb-2 block text-sm font-medium text-zinc-700"
                    >
                      Delivery Address
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      required
                      rows={4}
                      placeholder="Enter your full delivery address"
                      value={form.address}
                      onChange={handleChange}
                      className={inputClassName}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-8 w-full rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700 hover:shadow-md active:scale-[0.99]"
                >
                  Place Order
                </button>
              </form>

              <aside className="h-fit rounded-2xl border border-zinc-100 bg-white p-6 shadow-md">
                <h3 className="text-lg font-semibold text-zinc-900">
                  Order Summary
                </h3>

                <ul className="mt-4 divide-y divide-zinc-100">
                  {cartItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-4 py-3 first:pt-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-zinc-900">
                          {item.name}
                        </p>
                        <p className="text-xs text-zinc-500">
                          Qty: {item.quantity} · ¥{item.price} each
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-zinc-700">
                        ¥{item.price * item.quantity}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
                  <span className="font-semibold text-zinc-900">Total</span>
                  <span className="text-xl font-bold text-green-700">
                    ¥{total}
                  </span>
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
