"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#1a5c38] shadow-lg">

      {/* Announcement Bar */}
      <div className="bg-[#145230] py-2 text-center text-xs font-medium text-green-100">
        🚚 Free delivery on orders above ¥3000
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">

        {/* Logo */}
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-2xl font-extrabold tracking-tight text-white">
            Bappu Bazaar
          </span>
          <span className="text-xs text-green-200">
            Japan's Freshest Indian Groceries
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/" className="text-sm font-medium text-green-100 hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/about" className="text-sm font-medium text-green-100 hover:text-white transition-colors">
            About Us
          </Link>
          <Link href="/contact" className="text-sm font-medium text-green-100 hover:text-white transition-colors">
            Contact
          </Link>
          <Link href="/shipping" className="text-sm font-medium text-green-100 hover:text-white transition-colors">
            Shipping
          </Link>
        </nav>

        {/* Right side: Cart + WhatsApp */}
        <div className="flex items-center gap-3">

          {/* WhatsApp Button */}
          <a
          href={"https://wa.me/81XXXXXXXXXX"}
            target={"_blank"}
            rel={"noopener noreferrer"}
            className="hidden md:flex items-center gap-2 rounded-full bg-[#25D366] px-3 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#20ba5a]"
          >
            <span>💬</span>
            <span>WhatsApp</span>
          </a>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-full bg-white/15 px-3 py-2 transition-colors hover:bg-white/25"
            aria-label="View cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-6 w-6 text-white"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>
            <span className="hidden text-sm font-medium text-white sm:inline">
              Cart
            </span>
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-green-700">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile menu button */}
          <button
            className="flex items-center justify-center rounded-full bg-white/15 p-2 text-white md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="border-t border-green-700 bg-[#1a5c38] px-4 pb-4 md:hidden">
          <nav className="flex flex-col gap-3 pt-3">
            <Link href="/" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-green-100 hover:text-white">
              Home
            </Link>
            <Link href="/about" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-green-100 hover:text-white">
              About Us
            </Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-green-100 hover:text-white">
              Contact
            </Link>
            <Link href="/shipping" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-green-100 hover:text-white">
              Shipping
            </Link>
            <a
              href="https://wa.me/81XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-green-300 hover:text-white"
            >
              💬 WhatsApp Us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}