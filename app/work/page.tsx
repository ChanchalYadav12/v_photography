"use client"
import Image from "next/image"



export default function Work() {
  return (
    <main className="px-8 py-24 space-y-32 page-transition bg-white">

      {/* Wedding Section */}
      <section>
        <h2 className="text-3xl text-black">Wedding Stories</h2>
        <div className="w-60 h-[2px] bg-black mt-0.5 mb-2"></div>
        <p className="text-stone-700 text-lg font-medium max-w-2xl mb-10 leading-relaxed">
            Real moments, raw emotions, and stories that unfold naturally.
            
            Capturing weddings the way they are felt, not staged.
        </p>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Image src="/photo1.jpeg" alt="Wedding" width={500} height={400} className="object-cover w-full h-72 image-reveal" />
          <Image src="/photo1.jpeg" alt="Wedding" width={500} height={400} className="object-cover w-full h-72 image-reveal" />
          <Image src="/photo1.jpeg" alt="Wedding" width={500} height={400} className="object-cover w-full h-72 image-reveal" />
        </div>
        <div className="mt-10 flex justify-end pr-2">
            <button className="border border-neutral-800 px-6 py-2 text-sm tracking-widest text-neutral-800 transition hover:bg-neutral-900 hover:text-white">
                VIEW MORE
            </button>
        </div>

      </section>

      {/* Portrait Section */}
      <section>
        <h2 className="text-3xl text-black">Portraits</h2>
        <div className="w-32 h-[2px] bg-black mt-0.5 mb-2"></div>
        <p className="text-stone-700 text-lg font-medium max-w-2xl mb-10 leading-relaxed">
          Simple, honest portraits focused on expression, light, and personality.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Image src="/photo1.jpeg" alt="Portrait" width={500} height={400} className="object-cover w-full h-72 image-reveal" />
          <Image src="/photo1.jpeg" alt="Portrait" width={500} height={400} className="object-cover w-full h-72 image-reveal" />
          <Image src="/photo1.jpeg" alt="Portrait" width={500} height={400} className="object-cover w-full h-72 image-reveal" />
        </div>
        <div className="mt-10 flex justify-end pr-2">
            <button className="border border-neutral-800 px-6 py-2 text-sm tracking-widest text-neutral-800 transition hover:bg-neutral-900 hover:text-white">
                VIEW MORE
            </button>
        </div>
      </section>

      {/* Street & Travel Section */}
      <section>
        <h2 className="text-3xl text-black">Street & Travel</h2>
        <div className="w-55 h-[2px] bg-black mt-0.5 mb-2"></div>
        <p className="text-stone-700 text-lg font-medium max-w-2xl mb-10 leading-relaxed">
          Unplanned moments, quiet streets, and stories found while moving.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Image src="/photo1.jpeg" alt="Street" width={500} height={400} className="object-cover w-full h-72 image-reveal" />
          <Image src="/photo1.jpeg" alt="Street" width={500} height={400} className="object-cover w-full h-72 image-reveal" />
          <Image src="/photo1.jpeg" alt="Street" width={500} height={400} className="object-cover w-full h-72 image-reveal" />
        </div>
        <div className="mt-10 flex justify-end pr-2">
            <button className="border border-neutral-800 px-6 py-2 text-sm tracking-widest text-neutral-800 transition hover:bg-neutral-900 hover:text-white">
                VIEW MORE
            </button>
        </div>
      </section>

    </main>
  )
}
