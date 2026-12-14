import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Closing({
  title = "What would you like to check?",
  text = "Tell us which systems you compare. Get an invitation to try Rift with your team.",
  href = "/contact/",
  action = "Get early access",
}) {
  return (
    <section className="closing">
      <div className="wrap">
        <h2 className="heading">{title}</h2>
        <p className="lead">{text}</p>
        <Link href={href} className="button">
          {action} <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
