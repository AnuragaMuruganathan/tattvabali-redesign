import type { Metadata } from "next";
import { PageShell, Words } from "@/components/PageShell";
import { BookingForm } from "@/components/Forms";
import { HeroSlides } from "@/components/HeroSlides";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description: "Book directly with Tattva Ubud or Tattva Uluwatu and save.",
};

export default function Booking() {
  return (
    <PageShell page="booking">
      <section className="frame split" aria-label="Book your stay">
        <div className="split__text">
          <Words as="h1" text="Book your stay" className="h1" />
          <p className="lead" data-reveal>
            Book directly and save. Whoever you are, whatever you seek, it all starts here.
          </p>
          <BookingForm />
        </div>
        <div className="split__media">
          <HeroSlides
            box={{ w: "58vw", h: "100vh" }}
            slides={[
              { name: "tattva-ubud-bedroom-view", alt: "Bedroom at Tattva Ubud" },
              { name: "bedroom-deluxe-room-with-balcony-tattva-uluwatu", alt: "Deluxe room at Tattva Uluwatu" },
              { name: "night-poolside-tattva-bali", alt: "Pool at night, Tattva Ubud" },
            ]}
          />
        </div>
      </section>
    </PageShell>
  );
}
