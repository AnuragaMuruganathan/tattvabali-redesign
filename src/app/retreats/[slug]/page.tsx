import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell, Words } from "@/components/PageShell";
import { Img } from "@/components/Img";
import { locations, retreats, wa } from "@/data/site";

export function generateStaticParams() {
  return retreats.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/retreats/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const r = retreats.find((x) => x.slug === slug);
  if (!r) return {};
  return { title: `${r.title}, ${locations[r.location].name}`, description: r.intro };
}

export default async function RetreatPage({ params }: PageProps<"/retreats/[slug]">) {
  const { slug } = await params;
  const r = retreats.find((x) => x.slug === slug);
  if (!r) notFound();
  const loc = locations[r.location];
  const isUlu = r.location === "uluwatu";
  const single = r.packages.length === 1;
  const others = retreats.filter((x) => x.location === r.location && x.slug !== r.slug);

  return (
    <PageShell page={`retreat-${r.slug}`}>
      {/* 1. Hero: photo opens from the disc, text on paper */}
      <section className="frame frame--hero split split--flip" aria-label={r.title}>
        <div className="split__text">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="loc" src={`/img/${loc.logo}.webp`} alt={loc.name} width={84} height={84} />
          <Words as="h1" text={r.title} className="h1" />
          <p className="h3" style={{ color: isUlu ? "var(--ocean)" : "var(--gold-ink)" }} data-reveal>
            {r.tagline}
          </p>
          <p className="lead" data-reveal>
            {r.intro}
          </p>
          <div className="actions" data-reveal>
            <a className={`btn ${isUlu ? "btn--ocean" : "btn--gold"}`} href={wa(`Hello, I would like to book the ${r.title} retreat at ${loc.name}.`)} target="_blank" rel="noopener noreferrer">
              Book this retreat
            </a>
            <a className="btn btn--line" href="#packages">
              See packages
            </a>
          </div>
        </div>
        <div className="split__media" data-disc>
          <Img name={r.image} alt={r.title} w="58vw" h="100vh" priority />
        </div>
      </section>

      {/* 2. Packages (last section, fits with the footer) */}
      <section className={`frame pk${single ? " pk--one" : ""}`} id="packages" aria-label="Packages">
        <div className="pk__lead">
          <div>
            <h2 className="h2" data-reveal>{r.slug === "tattva-soul-recovery-ritual" ? "The ritual" : single ? "Your package" : "Choose your package"}</h2>
            <nav className="pk__more" aria-label="More retreats">
              {others.slice(0, 2).map((o) => (
                <Link key={o.slug} href={`/retreats/${o.slug}`} className="link">
                  {o.title}
                </Link>
              ))}
              <Link href={`/${r.location}`} className="link">
                All {loc.name} retreats
              </Link>
            </nav>
          </div>
          <div className="ph" data-disc>
            <Img name={r.image2} alt="" w={single ? "50vw" : "22vw"} h="45vh" m="100vw" />
          </div>
        </div>
        {r.packages.map((p) => (
          <div className="pk__col" key={p.name} data-rise>
            <p className="pk__name">{p.name}</p>
            <p className="pk__price">{p.price}</p>
            <ul className="ticks">
              {p.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <a
              className={`btn ${isUlu ? "btn--ocean" : "btn--gold"}`}
              href={wa(`Hello, I would like to book ${r.title} (${p.name}) at ${loc.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book {p.name.split(",")[0]}
            </a>
          </div>
        ))}
        <div className="pk__wide">
          {r.wide.map((w) => (
            <div className="ph" key={w} data-disc>
              <Img name={w} alt="" w={single ? "50vw" : `${Math.round(62 / r.wide.length)}vw`} h="45vh" />
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
