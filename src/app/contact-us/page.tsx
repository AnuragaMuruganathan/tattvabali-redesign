import type { Metadata } from "next";
import { PageShell, Words } from "@/components/PageShell";
import { ContactForm } from "@/components/Forms";
import { Img } from "@/components/Img";
import { contact, locations, wa } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Questions about rooms, yoga, surf, packages or airport transfers? Contact Tattva Bali on WhatsApp or email.",
};

export default function ContactPage() {
  return (
    <PageShell page="contact">
      {/* single section: details | form | photo */}
      <section className="frame contact" aria-label="Contact Tattva Bali">
        <div className="contact__info">
          <Words as="h1" text="Contact us" className="h1" />
          <p className="lead" data-reveal>
            Reservations, packages, airport transfers or any question about your stay. We are happy to help.
          </p>
          <div className="contact-list" data-stagger>
            <p>
              <strong>WhatsApp</strong>
              <a className="link" href={wa()} target="_blank" rel="noopener noreferrer">
                {contact.phone}
              </a>
            </p>
            <p>
              <strong>Email</strong>
              <a className="link" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </p>
            {(["ubud", "uluwatu"] as const).map((k) => (
              <div key={k}>
                <strong>{locations[k].name}</strong>
                <address>{locations[k].address}</address>
                <a className="link" href={locations[k].map} target="_blank" rel="noopener noreferrer">
                  Open map
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className="contact__form">
          <h2 className="h2" data-reveal>Write to us</h2>
          <ContactForm />
        </div>
        <div className="contact__img">
          <div className="drift" data-drift>
            <Img name="tattva-uluwatu-wellness" alt="Balinese blessing at Tattva Uluwatu" w="28vw" h="115vh" mh="64vw" priority />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
