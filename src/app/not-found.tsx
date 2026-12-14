import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="vista">
      <div className="wrap">
        <h1>
          Page <em>not found.</em>
        </h1>
        <p className="lead">Try the main page or pick a use case from the menu.</p>
        <Link className="button" href="/">
          Back to Rift <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
