import { Suspense } from "react";
import { pageMeta, email } from "@/content/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata = pageMeta(
  "/contact/",
  "Get early access",
  "Join the Rift early access list or ask about a private evaluation for your team.",
);

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <section className="wrap prose">
          <h1>Get early access</h1>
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
