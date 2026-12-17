import { Suspense } from "react";
import { pageMeta, email } from "@/content/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata = pageMeta(
  "/contact/",
  "Get early access or request a pilot",
  "Request a private settlement pilot, discuss pricing or ask about a reconciliation workflow. Describe the issue without sending financial records.",
);

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <section className="wrap prose">
          <h1>Get early access or request a pilot</h1>
          <p>
            Contact the team directly at <a href={"mailto:" + email}>{email}</a>.
          </p>
        </section>
      }
    >
      <ContactForm />
    </Suspense>
  );
}
