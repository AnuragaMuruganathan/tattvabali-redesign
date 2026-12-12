import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, Words } from "@/components/PageShell";
import { Switcher } from "@/components/Switcher";
import { Img } from "@/components/Img";
import { retreats, wa } from "@/data/site";

export const metadata: Metadata = {
  title: "Tattva Uluwatu: Surf & Yoga Retreat",
  description: "Daily surf sessions, yoga classes and Balinese culture at a relaxing coastal retreat near Uluwatu, Bali.",
};

export default function Uluwatu() {
  const ulu = retreats.filter((r) => r.location === "uluwatu");
  return (
    <PageShell page="uluwatu">
      {/* 1. Hero: three portrait panels + text */}
      <section className="frame frame--hero split split--flip" aria-label="Tattva Uluwatu">
        <div className="split__text">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="loc" src="/img/tattva-uluwatu-logo.webp" alt="" width={84} height={84} />
          <Words as="h1" text="Tattva Uluwatu" className="h1" />
          <p className="h3" style={{ color: "var(--ocean)" }} data-reveal>
            Surf, yoga and wellness
          </p>
          <p className="lead" data-reveal>
            Daily surf sessions, yoga classes and Balinese culture in a relaxing coastal setting.
          </p>
          <div className="actions" data-reveal>
            <Link href="/booking" className="btn btn--ocean">
              Book your stay
            </Link>
            <a href={wa("Hello, I have a question about Tattva Uluwatu.")} className="btn btn--line" target="_blank" rel="noopener noreferrer">
              Ask on WhatsApp
            </a>
          </div>
        </div>
        <div className="tri" data-fan>
          {[
            ["uluwatu-yoga-surf-bali", "Surfer walking out with her board", "Surf"],
            ["wave-surf-yoga-retreat-bali", "Friends carrying yoga mats on the beach", "Yoga"],
            ["yoga-surf-uluwatu-bali", "Surfer in the white water", "Ocean"],
          ].map(([n, a, cap]) => (
            <div className="ph" key={n}>
              <span className="ph__cap" aria-hidden="true">{cap}</span>
              <Img name={n} alt={a} w="20vw" h="100vh" m="33vw" mh="63vw" priority />
            </div>
          ))}
        </div>
      </section>

      {/* 2. Surf + yoga */}
      <section className="frame close" aria-label="Surf and yoga">
        <div className="close__mosaic">
          <div className="ph" data-disc>
            <Img name="yoga-surf-in-uluwatu-bali" alt="Beach yoga under the trees" w="25vw" h="100vh" m="50vw" mh="75vw" position="50% 60%" />
          </div>
          <div className="ph" data-disc>
            <Img name="learn-surfing-in-bali" alt="Surf lesson on the sand" w="25vw" h="50vh" m="50vw" />
          </div>
          <div className="ph" data-disc>
            <Img name="uluwatu-yoga-retreat-bali" alt="Guided yoga class in the Uluwatu studio" w="25vw" h="50vh" m="50vw" />
          </div>
        </div>
        <div className="close__text">
          <Words text="Ride the waves, then flow" className="h2" />
          <p className="lead" data-reveal>
            Learn to surf with experienced local instructors, then unwind with yoga for flexibility and calm.
          </p>
          <ul className="ticks" data-stagger>
            <li>Surf sessions at Uluwatu’s famous breaks</li>
            <li>Surf-friendly flow and restorative yoga</li>
            <li>Sunsets, cliffs and hidden beaches</li>
            <li>Pool, garden patio and healthy meals</li>
          </ul>
        </div>
      </section>

      {/* 3. Retreats: zig-zag columns */}
      <section className="frame zz" aria-label="Uluwatu retreats">
        <div className="zz__intro">
          <Words text="Uluwatu wellness and retreats" className="h2" />
          <p className="lead" data-reveal>
            Yoga, surf and soulful rituals by the ocean, from 3 to 7 days.
          </p>
        </div>
        {ulu.map((r) => (
          <Link key={r.slug} href={`/retreats/${r.slug}`} className="zz__col" data-rise>
            <div className="ph">
              <Img name={r.image} alt={r.title} w="24vw" h="70vh" m="100vw" />
            </div>
            <div className="zz__body">
              <h3 className="h3">{r.title}</h3>
              <p>{r.short}</p>
              <span className="card__from">From {r.from}</span>
            </div>
          </Link>
        ))}
      </section>

      {/* 4. Rooms */}
      <section className="frame frame--sand" aria-label="Rooms">
        <Switcher
          id="ulu-room"
          heading="Rooms at Tattva Uluwatu"
          flip
          items={[
            {
              label: "Deluxe with balcony",
              title: "Deluxe room with balcony, 40 sqm",
              text: "Extra space and your own private balcony for quiet time.",
              list: ["Double or twin beds", "Private balcony", "Air conditioning", "Flat-screen TV", "Natural stone bathroom", "Free high-speed Wi-Fi"],
              images: ["deluxe-room-with-balcony-tattva-uluwatu", "bedroom-deluxe-room-with-balcony-tattva-uluwatu", "bathroom-deluxe-room-with-balcony-tattva-uluwatu"],
            },
            {
              label: "Standard garden view",
              title: "Standard garden view room, 40 sqm",
              text: "A cozy, thoughtfully designed space for restful sleep.",
              list: ["Double or twin beds", "Garden view", "Air conditioning", "Flat-screen TV", "Natural stone bathroom", "Free high-speed Wi-Fi"],
              images: ["standard-room-with-garden-tattva-uluwatu", "bedroom-view-standard-room-with-garden-view-tattva-uluwatu", "standard-room-with-garden-view-tattva-uluwatu"],
            },
          ]}
        />
      </section>

      {/* 5. Explore South Bali (last) */}
      <section className="frame frame--ink close" aria-label="Explore South Bali">
        <div className="close__text">
          <Words text="A journey within and without" className="h2" />
          <p className="lead" data-reveal>
            From Ungasan, explore the Bukit Peninsula’s cliffs, surf spots and hidden beaches.
          </p>
          <ul className="places ticks" data-stagger>
            <li>Nyang Nyang Beach</li>
            <li>Green Bowl Beach</li>
            <li>Thomas Beach</li>
            <li>Uluwatu Temple</li>
            <li>Kecak fire dance at sunset</li>
            <li>Nusa Penida day trips</li>
          </ul>
          <div className="actions" data-reveal>
            <Link href="/booking" className="btn btn--gold">
              Book your Uluwatu retreat
            </Link>
          </div>
        </div>
        <div className="close__mosaic">
          <div className="ph" data-disc>
            <Img name="bali-yoga-retreat-uluwatu" alt="Beach meditation at sunrise in Uluwatu" w="25vw" h="100vh" m="50vw" mh="75vw" position="70% 50%" />
          </div>
          <div className="ph" data-disc>
            <Img name="tattva-uluwatu-bali-pool" alt="Reading by the pool at Tattva Uluwatu" w="25vw" h="50vh" m="50vw" />
          </div>
          <div className="ph" data-disc>
            <Img name="tattva-uluwatu-yoga-studio" alt="Balinese ritual in the Uluwatu yoga studio" w="25vw" h="50vh" m="50vw" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
