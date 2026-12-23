import { LifestylePhoto } from "@/components/LifestylePhoto";
import { PHOTOS } from "@/lib/photos";

export function HomeHero() {
  return (
    <section className="wrap home-hero">
      <div className="home-hero-copy">
        <p className="eyebrow">Clean air, sized for real rooms</p>
        <h1 className="serif mt-2 text-4xl leading-[1.08] tracking-tight md:text-5xl lg:text-[3.35rem]">
          Find the right air purifier for the rooms you actually live in.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted md:text-lg">
          FilterTally matches a purifier to your room size, then shows the hidden
          5-year cost of replacement filters and electricity so a low sticker
          price does not hide a bigger bill.
        </p>
        <div className="trust-row mt-5">
          <span className="trust-pill">AHAM CADR math</span>
          <span className="trust-pill">Real 5-year filter costs</span>
          <span className="trust-pill">Zero sponsored picks</span>
        </div>
        <a href="#calculator" className="btn btn-primary mt-6">
          Size my room
        </a>
      </div>
      <figure className="hero-photo">
        <LifestylePhoto photo={PHOTOS.family} priority />
        <figcaption className="hero-caption">
          Sized for 4.8+ clean air changes/hr
        </figcaption>
      </figure>
    </section>
  );
}
