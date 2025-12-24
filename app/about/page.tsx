import Image from "next/image"

export default function About() {
  return (
    <main className="min-h-screen bg-white px-8 py-24 page-transition">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

        {/* TEXT — LEFT */}
        <div>
          <h1 className="text-4xl text-black mb-6">
            About Me
          </h1>

          <p className="text-neutral-700 text-lg leading-relaxed mb-6">
            I’m Vaibhav Yadav, a photographer driven by emotion, light,
            and honest moments. I believe photography is not about
            perfect poses, but about capturing stories as they naturally unfold.
          </p>

          <p className="text-neutral-700 text-lg leading-relaxed mb-6">
            My work spans weddings, portraits, street, and travel photography.
            Each frame is approached with patience and intention,
            allowing real expressions and atmosphere to lead the story.
          </p>

          <p className="text-neutral-700 text-lg leading-relaxed">
            Whether documenting a wedding day or a quiet street,
            my focus remains the same — to create images that feel
            timeless, personal, and meaningful.
          </p>
        </div>

        {/* PHOTO — RIGHT */}
        <div>
          <Image
            src="/vaibhav.jpg"
            alt="Vaibhav Yadav – Photographer"
            width={520}
            height={650}
            className="object-cover w-full h-[520px]"
          />
        </div>

      </div>
    </main>
  )
}
