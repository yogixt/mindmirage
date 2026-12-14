import Image from "next/image";

/* Guruji's portrait as a small arched frame (a temple niche), gold hairline,
   maroon block set behind. Deliberately modest in size: the teacher is
   honoured, not used as a billboard. */
export default function GurujiFrame({ className = "" }: { className?: string }) {
  return (
    <figure className={`relative mx-auto w-full max-w-[260px] ${className}`}>
      <div className="relative">
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-full bg-maroon" />
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-gold bg-paper-deep p-1.5">
        <div className="relative h-full w-full overflow-hidden rounded-t-full">
          <Image
            src="/acharya-ji.jpg"
            alt="Acharya Bhagyashree Joshi Ji by the Gaṅgā in Rishikesh"
            fill
            sizes="260px"
            className="object-cover"
            style={{ objectPosition: "28% 15%" }}
          />
        </div>
      </div>
      </div>
      <figcaption className="deva mt-6 text-center text-lg text-ink">आचार्य भाग्यश्री जोशी जी</figcaption>
    </figure>
  );
}
