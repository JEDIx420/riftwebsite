import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { AnalyticsPreferences } from "./AnalyticsPreferences";
import { Brand } from "./Brand";
import { financeCases } from "@/content/useCases";
import { productLinks, resources } from "./NavigationLinks";

const sections = [
  {
    title: "Product",
    links: [
      ...productLinks,
      { title: "Pilot calculator", href: "/licensing/#calculator" },
    ],
  },
  {
    title: "Solutions",
    links: financeCases
      .map((c) => ({ title: c.title, href: "/solutions/" + c.slug + "/" }))
      .concat({ title: "All solutions", href: "/solutions/" }),
  },
  {
    title: "Resources",
    links: [
      ...resources,
      {
        title: "Cost & ROI calculators",
        href: "https://eagleeyesystems.in/tools",
      },
    ],
  },
  {
    title: "Company",
    links: [
      { title: "About us", href: "/company/" },
      { title: "Get early access", href: "/contact/" },
      { title: "Contact", href: "/contact/?intent=general" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bottom">
      <div className="wrap">
        <div className="foot-nav">
          <div className="foot-brand">
            <Brand />
            <p>AI-assisted payment reconciliation on your infrastructure.</p>
            <a href="https://eagleeyesystems.in/">
              By Eagle Eye Systems <ArrowUpRight size={15} />
            </a>
          </div>
          {sections.map((section) => (
            <div key={section.title}>
              <h2>{section.title}</h2>
              {section.links.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.title}
                  {link.href.startsWith("https:") && <ArrowUpRight size={14} />}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="foot-fine">
          <span>
            © {new Date().getFullYear()} Eagle Eye Research and Deployment Labs
            Private Limited
          </span>
          <div>
            <Link href="/privacy/">Privacy</Link>
            <Link href="/terms/">Terms</Link>
            <AnalyticsPreferences />
            <a href="#main">
              Back to top <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
