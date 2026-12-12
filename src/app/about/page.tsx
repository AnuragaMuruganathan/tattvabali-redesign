import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, Words } from "@/components/PageShell";
import { Img } from "@/components/Img";
import { contact, locations, wa } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Tattva Ubud Retreat & Wellness and Tattva Uluwatu Surf & Yoga Retreat, operated by PT Tattva Kharisma Bali.",
};

export default function About() {
  return (
    <PageShell page="about">
      {/* 1. Hero: text + 3-photo mosaic */}
      <section className="frame frame--hero close" aria-label="About Tattva Bali">
        <div className="close__text">
          <Words as="h1" text="About us" className="h1" />
          <p className="h3 gold" data-reveal>
            {contact.company}
          </p>
          <p className="lead" data-reveal>
            A serene riverside sanctuary in Ubud and a coastal surf and yoga retreat in Uluwatu. Each has its own atmosphere, so you can choose the experience that suits you.
          </p>
          <p className="lead" data-reveal>
            Both are operated by {contact.company}, a legally registered Indonesian company committed to professional, transparent hospitality.
          </p>
          <div className="actions" data-reveal>
            <Link href="/contact-us" className="btn btn--gold">
              Contact us
            </Link>
          </div>
        </div>
        <div className="close__mosaic">
          <div className="ph" data-disc>
            <Img name="tattva-ubud-bali-front" alt="Entrance of Tattva Ubud" w="25vw" h="100vh" m="50vw" mh="75vw" priority />
          </div>
          <div className="ph" data-disc>
            <Img name="guru-dian-bali-yoga-retreats" alt="Guests meditating with a teacher" w="25vw" h="50vh" m="50vw" />
          </div>
          <div className="ph" data-disc>
            <Img name="pateo-tattva-uluwatu" alt="Garden patio at Tattva Uluwatu" w="25vw" h="50vh" m="50vw" />
          </div>
        </div>
      </section>

      {/* 2. Two retreats (last) */}
      <section className="frame visit" aria-label="Our retreats">
        {(["ubud", "uluwatu"] as const).map((k, i) => (
          <div className="visit__col has-fill" key={k} style={{ order: i === 0 ? 0 : 2 }} data-stagger>
            <div className="fill fill--top ph">
              <Img name={k === "ubud" ? "tattva-ubud-bedroom" : "livingroom-tattva-uluwatu"} alt={k === "ubud" ? "Bed with offering at Tattva Ubud" : "Living room at Tattva Uluwatu"} w="32vw" h="40vh" />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/img/${locations[k].logo}.webp`} alt="" width={72} height={72} loading="lazy" />
            <h2 className="h3">{locations[k].full}</h2>
            <address>{locations[k].address}</address>
            <div className="actions">
              <Link className={`btn ${k === "ubud" ? "btn--gold" : "btn--ocean"}`} href={`/${k}`}>
                Explore {locations[k].name}
              </Link>
              <a className="link" href={locations[k].map} target="_blank" rel="noopener noreferrer">
                Open map
              </a>
            </div>
          </div>
        ))}
        <div className="visit__mid" style={{ order: 1 }}>
          <Img name="art-ornament-tattva-ubud" alt="Hand-carved Balinese ornament" w="36vw" h="100vh" />
          <div className="h2" style={{ display: "grid", gap: 14, justifyItems: "center" }}>
            <span>Here for you</span>
            <a className="btn btn--line" style={{ fontSize: 16, textTransform: "none" }} href={wa()} target="_blank" rel="noopener noreferrer">
              WhatsApp {contact.phone}
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
