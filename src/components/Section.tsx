import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Closing({
  title = "What would you like to verify?",
  text = "Pick a migration, a month of payments or a recurring check. Compare the results and resource use on your own infrastructure.",
  href = "/contact/?intent=evaluation",
  action = "Request a pilot",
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
