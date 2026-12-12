import Link from "next/link";
import { PageShell, Words } from "@/components/PageShell";
import { TwoWorlds } from "@/components/TwoWorlds";
import { RetreatIndex } from "@/components/RetreatIndex";
import { Reviews } from "@/components/Reviews";
import { Img } from "@/components/Img";
import { locations, retreats, wa } from "@/data/site";

export default function Home() {
  return (
    <PageShell page="home">
      {/* 1. Hero: two worlds, one disc. Ubud and Uluwatu open from the seam that carries the logo. */}
      <section className="frame frame--hero" aria-label="Welcome">
        <TwoWorlds />
      </section>

      {/* 2. Retreat index */}
      <section className="frame frame--sand" id="retreats" aria-label="Featured retreats">
        <RetreatIndex
          title="Featured Bali yoga retreats"
          tabs={[
            { key: "ubud", label: "Tattva Ubud", items: retreats.filter((r) => r.location === "ubud") },
            { key: "uluwatu", label: "Tattva Uluwatu", items: retreats.filter((r) => r.location === "uluwatu") },
          ]}
        />
      </section>

      {/* 4. Rituals mosaic */}
      <section className="frame ritual" aria-label="Yoga and rituals">
        <div className="ritual__text">
          <Words text="Yoga, ritual and stillness" className="h2" />
          <p className="lead" data-reveal>
            Daily yoga, meditation and authentic Balinese healing, guided by local teachers.
          </p>
          <div className="actions" data-reveal>
            <Link href="/yoga-teachers" className="btn btn--line">
              Meet our teachers
            </Link>
          </div>
        </div>
        <div className="ritual__mosaic">
          {[
            ["water-bless", "Balinese water purification ritual", "Water blessing"],
            ["samadhi-shores", "Sound healing with a singing bowl", "Sound healing"],
            ["uluwatu-wellness-retreat-bali", "Flower offerings and clay pots", "Offerings"],
            ["healthy-food-tattva-ubud", "Healthy breakfast at Tattva Ubud", "Healthy meals"],
            ["learn-surfing-in-bali", "Surf lesson on the beach in Uluwatu", "Surf sessions"],
          ].map(([n, a, cap], i) => (
            <div className="ph" key={n} data-disc>
              <span className="ph__cap" aria-hidden="true">{cap}</span>
              <Img name={n} alt={a} {...(i === 0 ? { w: "26vw", h: "100vh", m: "40vw", mh: "75vw" } : { w: "20vw", h: "50vh", m: "33vw", mh: "37vw" })} />
            </div>
          ))}
        </div>
      </section>

      {/* 5. Reviews */}
      <section className="frame frame--ink voices" aria-label="Guest reviews">
        <div className="voices__img">
          <div className="drift" data-drift>
            <Img name="tattva-bali-guest" alt="Guest relaxing by the pool at Tattva Ubud" w="50vw" h="115vh" mh="85vw" />
          </div>
        </div>
        <div className="voices__body">
          <Words text="What guests are saying" className="h2" />
          <Reviews />
        </div>
      </section>

      {/* 6. Visit (last section, fits on one screen with the footer) */}
      <section className="frame visit" aria-label="Book a retreat">
        {(["ubud", "uluwatu"] as const).map((k, i) => (
          <div className="visit__col has-fill" key={k} style={{ order: i === 0 ? 0 : 2 }} data-stagger>
            <div className="fill fill--top ph">
              <Img name={k === "ubud" ? "bedroom-view-tattva-ubud" : "bedroom-view-tattva-uluwatu-bali"} alt={`Room at ${locations[k].name}`} w="32vw" h="40vh" />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/img/${locations[k].logo}.webp`} alt="" width={72} height={72} loading="lazy" />
            <h3 className="h3">{locations[k].name}</h3>
            <address>{locations[k].address}</address>
            <div className="actions">
              <a className={`btn ${k === "ubud" ? "btn--gold" : "btn--ocean"}`} href={wa(`Hello, I would like to book ${locations[k].name}.`)} target="_blank" rel="noopener noreferrer">
                Book {locations[k].name}
              </a>
              <a className="link" href={locations[k].map} target="_blank" rel="noopener noreferrer">
                Open map
              </a>
            </div>
          </div>
        ))}
        <div className="visit__mid" style={{ order: 1 }}>
          <Img name="two-sacred-space-bali-wellness" alt="Balinese canang flower offering" w="36vw" h="100vh" />
          <Words text="Two sacred spaces, one soulful journey" className="h2" />
        </div>
      </section>
    </PageShell>
  );
}
