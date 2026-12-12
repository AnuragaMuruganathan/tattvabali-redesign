import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, Words } from "@/components/PageShell";
import { Teachers } from "@/components/Teachers";
import { Img } from "@/components/Img";

export const metadata: Metadata = {
  title: "Yoga Teachers",
  description: "Meet the experienced Balinese yoga teachers guiding classes at Tattva Ubud and Tattva Uluwatu.",
};

export default function TeachersPage() {
  return (
    <PageShell page="teachers">
      {/* 1. Hero: wide group photo with text plate */}
      <section className="frame frame--hero" aria-label="Yoga teachers">
        <div className="bg">
          <div className="drift" data-drift>
          <Img name="bali-yoga-classes-ubud" alt="Teachers and guests together in the Ubud yoga shala" w="100vw" h="115vh" mh="100vh" priority position="50% 40%" />
          </div>
        </div>
        <div className="hero__plate">
          <Words as="h1" text="Yoga teachers" className="h1" />
          <p className="lead" data-reveal>
            Welcoming, experienced teachers rooted in traditional and modern practice, for beginners and seasoned yogis.
          </p>
          <div className="actions" data-reveal>
            <Link href="#teachers" className="btn btn--gold">
              Meet the teachers
            </Link>
            <Link href="/gallery" className="btn btn--line">
              See classes
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Teacher switcher (last) */}
      <section className="frame frame--sand" id="teachers" aria-label="Our teachers">
        <Teachers />
      </section>
    </PageShell>
  );
}
