import Link from "next/link";
import { Img } from "@/components/Img";

export default function NotFound() {
  return (
    <main id="main">
      <section className="frame split" aria-label="Page not found">
        <div className="split__text">
          <h1 className="h1">Page not found</h1>
          <p className="lead">This path does not lead anywhere. Let us take you back to calm.</p>
          <div className="actions">
            <Link href="/" className="btn btn--gold">
              Back to home
            </Link>
          </div>
        </div>
        <div className="split__media">
          <Img name="yoga-shala-tattva-ubud" alt="Empty yoga deck in the Ubud jungle" />
        </div>
      </section>
    </main>
  );
}
