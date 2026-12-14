"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Brand } from "./Brand";
import { caseIcons, productLinks, resources } from "./NavigationLinks";
import { useCases } from "@/content/useCases";

const links = [
  { label: "Product", items: productLinks },
  {
    label: "Use cases",
    items: useCases.map(({ slug, title }) => ({
      title,
      href: "/solutions/" + slug + "/",
      icon: caseIcons[slug],
    })),
  },
  { label: "Test results", href: "/benchmarks/" },
  { label: "Resources", items: resources },
  { label: "Company", href: "/company/" },
];

export function Navbar() {
  const path = usePathname();
  const [panel, setPanel] = useState("");
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    setPanel("");
  };

  useEffect(() => {
    const outside = (event: Event) => {
      if (!container.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (panel) {
        container.current?.querySelector<HTMLButtonElement>(".nav-link[aria-expanded=true]")?.focus();
        setPanel("");
      } else if (open) {
        toggle.current?.focus();
        close();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open, panel]);

  return (
    <header
      className={"site-nav" + (path === "/" ? " sky" : "") + (open ? " is-open" : "")}
      ref={container}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <div className="wrap nav-inner">
        <Brand />
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => {
            setPanel("");
            setOpen(!open);
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main">
          {links.map(({ label, href, items }, i) => {
            if (href)
              return (
                <Link
                  className="nav-link"
                  key={label}
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                >
                  {label}
                </Link>
              );
            return (
              <div className="nav-item" key={label}>
                <button
                  type="button"
                  className="nav-link"
                  aria-expanded={panel === label}
                  aria-controls={"popup-" + i}
                  onClick={() => setPanel(panel === label ? "" : label)}
                >
                  {label}
                  <ChevronDown size={14} strokeWidth={2.1} />
                </button>
                <div
                  id={"popup-" + i}
                  hidden={panel !== label}
                  className={"menu-panel" + (i === 1 ? " cases-panel" : "")}
                >
                  {items?.map(({ href: url, icon: Icon, title }) => (
                    <Link href={url} key={title}>
                      <Icon size={18} />
                      {title}
                    </Link>
                  ))}
                  {i === 1 && (
                    <Link className="view-all" href="/solutions/">
                      All use cases <ArrowRight size={17} />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </nav>
        <Link className="button nav-cta" href="/contact/">
          Get early access <ArrowUpRight size={17} />
        </Link>
      </div>
    </header>
  );
}
