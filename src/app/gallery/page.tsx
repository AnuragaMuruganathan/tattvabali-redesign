import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, Words } from "@/components/PageShell";
import { GalleryStage } from "@/components/GalleryStage";
import { Img } from "@/components/Img";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: "Yoga sessions, rituals, surf and rooms at Tattva Ubud and Tattva Uluwatu, Bali.",
};

export default function GalleryPage() {
  return (
    <PageShell page="gallery">
      <section className="frame frame--hero" aria-label="Photo gallery">
        <GalleryStage />
      </section>

      {/* last */}
      <section className="frame frame--ink close" aria-label="Book your stay">
        <div className="close__text">
          <Words text="Two sacred spaces, one soulful journey" className="h2" />
          <p className="lead" data-reveal>
            Experience the magic of Tattva Ubud and Tattva Uluwatu, Bali.
          </p>
          <div className="actions" data-reveal>
            <Link href="/ubud" className="btn btn--gold">
              Tattva Ubud
            </Link>
            <Link href="/uluwatu" className="btn btn--ocean">
              Tattva Uluwatu
            </Link>
          </div>
        </div>
        <div className="close__mosaic">
          <div className="ph" data-disc>
            <Img name="tattva-bali-yoga-retreat-wellness" alt="Sound healing set-up in the yoga shala" w="25vw" h="100vh" m="50vw" mh="75vw" />
          </div>
          <div className="ph" data-disc>
            <Img name="tattva-bali-yoga-retreat" alt="Balinese flower offerings" w="25vw" h="50vh" m="50vw" />
          </div>
          <div className="ph" data-disc>
            <Img name="bali-yoga-retreat-uluwatu" alt="Beach meditation in Uluwatu" w="25vw" h="50vh" m="50vw" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
