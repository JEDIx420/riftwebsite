import Link from "next/link";
import { pageMeta } from "@/content/site";

export const metadata = pageMeta(
  "/privacy/",
  "Privacy",
  "How Eagle Eye handles Rift early access requests, website activity and the data you compare.",
);

export default function PrivacyPage() {
  return (
    <article className="wrap prose">
      <h1>Privacy policy</h1>
      <p className="lead">
        Eagle Eye Research and Deployment Labs Private Limited runs the Rift website. Here’s what happens
        to the information you share with us.
      </p>

      <h2>Early access and enquiries</h2>
      <p>
        We store your work email and any optional details you share about your role, interests or
        project. We use them to respond to your request, discuss an evaluation and let you know when Rift
        launches.
      </p>
      <p>
        In a local preview, requests stay on the machine running the preview. The form sends no external
        email and does not add you to the live launch list.
      </p>

      <h2>Your records</h2>
      <p>
        A brief description of the systems you want to compare is enough. Please leave customer records,
        financial transactions, health information, passwords and other sensitive data out of forms and
        emails.
      </p>
      <p>
        Rift runs on infrastructure you control. Your source records and comparison results stay in your
        environment. You choose who can access them and how long to keep them.
      </p>

      <h2>Website activity</h2>
      <p>
        This website uses no browser tracking scripts. The hosting provider may keep technical logs when
        it serves a page.
      </p>

      <h2>Privacy requests</h2>
      <p>
        To ask about your information or stop launch updates,{" "}
        <Link href="/contact/">contact the team</Link> or email{" "}
        <a href="mailto:jay@eagleeyesystems.in">jay@eagleeyesystems.in</a>.
      </p>
      <p>Last updated 14 December 2026.</p>
    </article>
  );
}
