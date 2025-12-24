import Link from "next/link"
import Image from "next/image"

export default function Home() {
  return (
    <main className="relative h-screen w-full overflow-hidden page-transition pt-24 z-0">

      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/bg01.jpeg"
          alt="Photography background"
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 -z-10" />


      {/* Content */}
      <div className="relative h-full flex items-center px-8">
        <div className="max-w-3xl animate-fadeInUp transition-transform duration-700 hover:-translate-y-1">

          <h1
            style={{ fontFamily: "Playfair Display, serif" }}
            className="text-4xl md:text-6xl leading-tight mb-6 text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
          >
            Capturing moments,
            <br />
            stories, and emotions
          </h1>

          <p className="text-gray-300 text-lg mb-10">
            Visual storytelling across weddings, portraits,
            travel, and everyday life.
          </p>

          <Link
            href="/work"
            className="inline-block border border-white text-white px-8 py-3 text-sm tracking-wide transition hover:bg-[var(--accent)] hover:text-black hover:shadow-[0_0_20px_rgba(199,167,109,0.2)]"
          >
            VIEW WORK
          </Link>
        </div>
      </div>

    </main>
  )
}
