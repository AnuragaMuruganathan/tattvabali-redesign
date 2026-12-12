import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, Words } from "@/components/PageShell";
import { HeroSlides } from "@/components/HeroSlides";
import { Switcher } from "@/components/Switcher";
import { Img } from "@/components/Img";
import { retreats, wa } from "@/data/site";

export const metadata: Metadata = {
  title: "Tattva Ubud: Riverside Yoga & Wellness Retreat",
  description: "A peaceful boutique riverside retreat in Ubud, Bali, with yoga, meditation and Balinese rituals in 6 private rooms.",
};

export default function Ubud() {
  const ubud = retreats.filter((r) => r.location === "ubud");
  return (
    <PageShell page="ubud">
      {/* 1. Split hero */}
      <section className="frame frame--hero split" aria-label="Tattva Ubud">
        <div className="split__text">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="loc" src="/img/tattva-bali-logo.webp" alt="" width={84} height={84} />
          <Words as="h1" text="Tattva Ubud" className="h1" />
          <p className="h3 gold" data-reveal>
            A peaceful riverside retreat in Ubud
          </p>
          <p className="lead" data-reveal>
            Lush greenery, the sound of the river and Balinese culture, with only 6 private rooms.
          </p>
          <ul className="chips" data-stagger>
            <li>Riverside yoga shala</li>
            <li>Pool and gardens</li>
            <li>10 minutes to Ubud</li>
          </ul>
          <div className="actions" data-reveal>
            <Link href="/booking" className="btn btn--gold">
              Book your stay
            </Link>
            <a href={wa("Hello, I have a question about Tattva Ubud.")} className="btn btn--line" target="_blank" rel="noopener noreferrer">
              Ask on WhatsApp
            </a>
          </div>
        </div>
        <div className="split__media">
          <HeroSlides
            box={{ w: "58vw", h: "100vh" }}
            slides={[
              { name: "yoga-shala-ubud-tattva-bali", alt: "Warrior pose on the jungle yoga deck" },
              { name: "tattva-ubud-pool", alt: "Pool beneath the thatched yoga shala" },
              { name: "soul-rebirth-retreat-tattva-bali", alt: "Offering-making class with guests" },
              { name: "tattva-ubud-bali-front", alt: "Entrance of Tattva Ubud Retreat & Wellness" },
            ]}
          />
        </div>
      </section>

      {/* 2. Stay: magazine layout */}
      <section className="frame mag" aria-label="Stay at Tattva Ubud">
        <div className="mag__big">
          <div className="drift" data-drift>
            <Img name="poolside-tattva-ubud" alt="Guest in the pool at Tattva Ubud" w="52vw" h="115vh" mh="85vw" />
          </div>
        </div>
        <div className="mag__side">
          <div className="plate">
            <Words text="Slow down by the river" className="h2" />
            <p className="lead" data-reveal>
              Yoga, meditation and quiet moments in nature, close to rice fields, temples and the cafés of Ubud.
            </p>
            <ul className="ticks" data-stagger>
              <li>Daily yoga and meditation sessions</li>
              <li>Traditional Balinese rituals and offerings</li>
              <li>Healthy meals with fresh local produce</li>
              <li>Easy access to Ubud’s culture and sights</li>
            </ul>
          </div>
          <div className="mag__pair">
            <div className="ph" data-disc>
              <Img name="tattva-ubud-lounge-bali" alt="Lounge corner by the pool" w="24vw" h="55vh" m="50vw" />
            </div>
            <div className="ph" data-disc>
              <Img name="art-ornament-tattva-ubud" alt="Hand-carved Balinese wood ornament" w="24vw" h="55vh" m="50vw" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Retreat cards */}
      <section className="frame frame--sand row4" aria-label="Ubud retreats">
        <div className="row4__head">
          <Words text="Ubud wellness and retreats" className="h2" />
          <Link href="/gallery" className="link" data-reveal>
            See the photo gallery
          </Link>
        </div>
        <div className="row4__grid">
          {ubud.map((r) => (
            <Link key={r.slug} href={`/retreats/${r.slug}`} className="card" data-rise>
              <div className="ph">
                <Img name={r.image} alt={r.title} w="25vw" h="70vh" m="100vw" />
              </div>
              <div className="card__body">
                <h3 className="h3">{r.title}</h3>
                <p>{r.short}</p>
                <span className="card__from">From {r.from}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Room amenities */}
      <section className="frame" aria-label="Room amenities">
        <Switcher
          id="ubud-room"
          heading="Room amenities"
          items={[
            {
              label: "Your room",
              title: "Handcrafted Balinese comfort",
              list: ["King-size or twin beds", "Soft cotton linens", "Air conditioning and fan", "Private terrace", "Flat-screen TV", "Safety deposit box", "Refillable glass bottles", "In-room aromatherapy"],
              images: ["bedroom-tattva-ubud", "bedroom-table-tattva-ubud", "bedroom-twins-tattva-ubud"],
            },
            {
              label: "Bathroom",
              title: "Natural stone bathrooms",
              list: ["En-suite natural stone design", "Hot and cold shower", "Bath, face and pool towels", "Natural bath products", "Hair dryer", "Flower bath on request"],
              images: ["bathroom-view-tattva-ubud", "bathtub-tattva-ubud", "bathroom-view-mirror-tattva-ubud"],
            },
            {
              label: "Conveniences",
              title: "Everything for a restful stay",
              list: ["Free high-speed Wi-Fi", "Universal plug adaptor", "Mosquito repellent", "Welcome guide", "Healthy breakfast", "Pool and lounge"],
              images: ["tattva-bali-retreats-ubud", "healthy-food-tattva-ubud", "night-poolside-tattva-bali"],
            },
          ]}
        />
      </section>

      {/* 5. Closing CTA (last) */}
      <section className="frame frame--ink close" aria-label="Book Tattva Ubud">
        <div className="close__text">
          <Words text="A return to wholeness" className="h2" />
          <p className="lead" data-reveal>
            Let the land, the wisdom of the locals and the power of stillness guide you. Your journey begins here.
          </p>
          <div className="actions" data-reveal>
            <Link href="/booking" className="btn btn--gold">
              Book your Ubud retreat
            </Link>
            <Link href="/yoga-teachers" className="btn btn--line" style={{ borderColor: "var(--paper)", color: "var(--paper)" }}>
              Meet the teachers
            </Link>
          </div>
        </div>
        <div className="close__mosaic">
          <div className="ph" data-disc>
            <Img name="yoga-shala-tattva-ubud-bali" alt="Golden Buddha in the Ubud yoga shala" w="25vw" h="100vh" m="50vw" mh="75vw" />
          </div>
          <div className="ph" data-disc>
            <Img name="ubud-yoga-retreats" alt="Morning yoga in the jungle" w="25vw" h="50vh" m="50vw" />
          </div>
          <div className="ph" data-disc>
            <Img name="super-food-tattva-bali" alt="Superfood bowl" w="25vw" h="50vh" m="50vw" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
