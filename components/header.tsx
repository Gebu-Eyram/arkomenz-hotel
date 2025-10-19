"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import Image from "next/image";

const navigation = [
  {
    label: "Home",
    href: "/",
    match: (pathname: string) => pathname === "/",
  },
  //   { label: "Facilities", href: "/#facilities" },
  { label: "Rooms", href: "/#rooms" },
  { label: "Testimonials", href: "/#testimonials" },
  {
    label: "Gallery",
    href: "/gallery",
    match: (pathname: string) => pathname.startsWith("/gallery"),
  },
  {
    label: "Contact",
    href: "/contact",
    match: (pathname: string) => pathname.startsWith("/contact"),
  },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsMenuOpen((previous) => !previous);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 font-sans">
      <div className="px-4 pt-4 sm:px-6 sm:pt-6">
        <div className="mx-auto w-full max-w-6xl rounded-3xl border border-emerald-900/10 bg-white/90  py-2  px-2 pl-4  backdrop-blur sm:rounded-2xl">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              onClick={closeMenu}
              className="text-lg font-semibold tracking-tight text-emerald-700 transition hover:text-emerald-600"
            >
              <Image
                src="/logo.png"
                alt="Arkomenz Logo"
                width={30}
                height={30}
                className="inline-block mr-2"
              />
              Arkomenz<span className="text-emerald-400">&trade;</span>
            </Link>

            <nav className="hidden flex-1 items-center justify-center gap-1 text-sm font-medium text-slate-600 md:flex">
              {navigation.map((item) => {
                const isActive = item.match?.(pathname) ?? false;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "rounded-full px-4 py-2 transition",
                      isActive
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "hover:bg-emerald-50 hover:text-emerald-700"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="ml-auto flex items-center gap-2">
              <a
                href="tel:+233506205363"
                className="hidden items-center justify-center rounded-full bg-emerald-700 px-6 py-3 text-sm  text-white transition hover:bg-emerald-800 md:inline-flex"
              >
                Book a Stay
              </a>
              <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={isMenuOpen}
                aria-controls="primary-navigation"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-emerald-900/20 text-emerald-700 transition hover:border-emerald-700 hover:text-emerald-900 md:hidden"
              >
                <span className="sr-only">Toggle navigation</span>
                {isMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {isMenuOpen ? (
            <div
              id="primary-navigation"
              className="mt-4 space-y-4 border-t border-emerald-900/10 pt-4 md:hidden"
            >
              <nav className="flex flex-col gap-2 text-sm font-medium text-slate-600">
                {navigation.map((item) => {
                  const isActive = item.match?.(pathname) ?? false;

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "rounded-full px-4 py-2 transition",
                        isActive
                          ? "bg-emerald-600 text-white"
                          : "hover:bg-emerald-50 hover:text-emerald-700"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
              <a
                href="tel:+233506205363"
                onClick={closeMenu}
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-emerald-700 px-6 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                Book a Stay
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
};

export default Header;
