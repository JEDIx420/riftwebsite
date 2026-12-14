import Link from "next/link";
import { ArrowRight, MessagesSquare } from "lucide-react";
import { caseIcons } from "./NavigationLinks";
import { useCases } from "@/content/useCases";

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

export function CaseGrid({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <div className="case-grid">
      {useCases.map(({ slug, title, summary }) => {
        const Icon = caseIcons[slug];
        return (
          <Link key={slug} href={"/solutions/" + slug + "/"} className="case-tile">
            <span className="case-icon">
              <Icon size={24} strokeWidth={1.7} />
              <ArrowRight size={18} />
            </span>
            <Heading>{title}</Heading>
            <p>{summary}</p>
          </Link>
        );
      })}
      <Link href="/contact/?intent=general" className="case-tile soft">
        <span className="case-icon">
          <MessagesSquare size={24} strokeWidth={1.7} />
          <ArrowRight size={18} />
        </span>
        <Heading>Another workflow?</Heading>
        <p>Tell us where your records disagree and which decisions depend on them.</p>
      </Link>
    </div>
  );
}
