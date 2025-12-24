export default function Contact() {
  return (
    <main className="min-h-screen bg-white px-8 py-24 page-transition">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h1 className="text-4xl text-black mb-6">
          Let’s Work Together
        </h1>

        {/* Intro text */}
        <p className="text-neutral-700 text-lg max-w-2xl mb-12 leading-relaxed">
          Have a project in mind, a story to tell, or an event coming up?
          I’m always open to meaningful collaborations and new ideas.
          Feel free to reach out.
        </p>

        {/* Contact Details */}
        <div className="space-y-6 text-neutral-700 text-lg">
          <p>
            <span className="text-black font-medium">Location:</span>{" "}
            Mumbai,India (available for travel)
          </p>

          <p>
            <span className="text-black font-medium">Email:</span>{" "}
            <a
              href="mailto:sonu05112005@gmail.com"
              className="hover:text-black transition"
            >
              sonu05112005@gmail.com
            </a>
          </p>  

          <p>
            <span className="text-black font-medium">Instagram:</span>{" "}
            <a
            href="https://instagram.com/sonu_arc"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-black transition"
        >
          @sonu_arc
          </a>
        </p>

        </div>

        {/* CTA */}
        <div className="mt-16">
          <a
            href="https://wa.me/9350562399"
            target="_blank"
            className="inline-block border border-black px-8 py-3 text-sm tracking-widest text-black transition hover:bg-black hover:text-white"
          >
            MESSAGE ON WHATSAPP
          </a>
        </div>

      </div>
    </main>
  )
}
