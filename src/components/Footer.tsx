import Link from "next/link";
import Image from "next/image";
import { contact, locations, nav, wa } from "@/data/site";
import { FooterHeight } from "./FooterHeight";

export function Footer() {
  return (
    <footer className="ftr" id="site-footer">
      <FooterHeight />
      <div className="ftr__top">
        <Link href="/" className="ftr__brand" aria-label="Tattva Bali home">
          <Image src="/img/tattva-bali-logo.webp" alt="" width={320} height={320} />
          <span>
            {contact.company}
            <small>{locations.ubud.full} and {locations.uluwatu.full}</small>
          </span>
        </Link>

        <nav className="ftr__links" aria-label="Footer">
          {nav.slice(1).map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <Link href="/about">About us</Link>
        </nav>

        <div className="ftr__contact">
          <a href={wa()} target="_blank" rel="noopener noreferrer">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span className="ftr__social">
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={contact.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </span>
        </div>
      </div>
      <p className="ftr__copy">© 2026 Tattva Bali. All rights reserved.</p>
    </footer>
  );
}
