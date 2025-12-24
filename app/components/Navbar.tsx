"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

const navLink =
  "relative pb-1 text-gray-200 transition-all duration-300 " +
  "hover:text-[var(--accent)] hover:tracking-wider " +
  "hover:drop-shadow-[0_0_8px_rgba(199,167,109,0.6)] " +
  "after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 " +
  "after:bg-[var(--accent)] after:transition-all after:duration-300 " +
  "hover:after:w-full"

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur">
      <div className="px-8 py-6 flex justify-between items-center">

        <h1 className="text-lg tracking-wide text-white">
            Vaibhav Yadav
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 text-sm">
          <Link
            href="/"
            className={`${navLink} ${
              pathname === "/" ? "text-[var(--accent)] after:w-full" : ""
            }`}
          >
            Home
          </Link>

          <Link
            href="/work"
            className={`${navLink} ${
              pathname === "/work" ? "text-[var(--accent)] after:w-full" : ""
            }`}
          >
            Work
          </Link>

          <Link
            href="/about"
            className={`${navLink} ${
              pathname === "/about" ? "text-[var(--accent)] after:w-full" : ""
            }`}
          >
            About
          </Link>

          <Link
            href="/contact"
            className={`${navLink} ${
              pathname === "/contact" ? "text-[var(--accent)] after:w-full" : ""
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu */}
        <MobileMenu />
      </div>
    </nav>
  )
}

function MobileMenu() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  const x = ((e.clientX - rect.left) / rect.width) * 100
  const y = ((e.clientY - rect.top) / rect.height) * 100

  e.currentTarget.style.setProperty("--x", `${x}%`)
  e.currentTarget.style.setProperty("--y", `${y}%`)
}

  return (
    <div className="md:hidden relative">
      <button
        onClick={() => setOpen(!open)}
        className="text-gray-300 text-xl"
      >
        ☰
      </button>

      {open && (
        <div className="absolute right-0 top-full w-48 bg-black/90 backdrop-blur animate-slideDown">
          {[
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: "About", path: "/about" },
            { name: "Contact", path: "/contact" },
          ].map(link => (
            <Link
              key={link.path}
              href={link.path}
              onClick={() => setOpen(false)}
              className={`block px-6 py-4 border-b border-white/10 ${
                pathname === link.path
                  ? "text-[var(--accent)]"
                  : "text-gray-300"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
