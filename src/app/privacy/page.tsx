import { Policy } from "@/components/Policy";
import Link from "next/link";
import { pageMeta } from "@/content/site";

export const metadata = pageMeta(
  "/privacy/",
  "Privacy",
  "How Eagle Eye handles Rift early access requests, website activity and the data you compare.",
);

export default function PrivacyPage() {
  return (
    <Policy
      updated={{ iso: "2026-12-15", label: "15 December 2026" }}
      title={
        <>
          Privacy <em>policy</em>
        </>
      }
      intro="Eagle Eye Research and Deployment Labs Private Limited runs the Rift website. Here’s what happens to the information you share with us."
      sections={[
        {
          id: "enquiries",
          heading: "Early access and enquiries",
          body: (
            <>
              <p>
                We store your work email and any optional details you share about your role,
                interests or project. We use them to respond to your request, discuss an evaluation
                and let you know when Rift launches.
              </p>
              <p>
                In a local preview, requests stay on the machine running the preview. The form sends
                no external email and does not add you to the live launch list.
              </p>
            </>
          ),
        },
        {
          id: "records",
          heading: "Your records",
          body: (
            <>
              <p>
                A brief description of the systems you want to compare is enough. Please leave
                customer records, financial transactions, health information, passwords and other
                sensitive data out of forms and emails.
              </p>
              <p>
                Rift runs on infrastructure you control. Your source records and comparison results
                stay in your environment. You choose who can access them and how long to keep them.
              </p>
            </>
          ),
        },
        {
          id: "activity",
          heading: "Website activity",
          body: (
            <>
              <p>
                If you allow analytics, we use Google Analytics cookies to measure page visits,
                form starts, waitlist signups and completed enquiries. Google receives the public
                page address without query parameters, the page title and the type of form or
                action. We also share selected referral sources and recognised campaign codes.
                We keep your email, message and comparison records out of these events.
              </p>
              <p>
                You can decline and still use the whole site. We remember your choice in this
                browser. Use Cookie settings in the footer to change it or withdraw permission
                and remove our analytics cookies. Read how{" "}
                <a href="https://policies.google.com/technologies/partner-sites">
                  Google uses information from partner sites
                </a>. Our hosting provider may keep technical logs when it serves a page.
              </p>
            </>
          ),
        },
        {
          id: "requests",
          heading: "Privacy requests",
          body: (
            <p>
              To ask about your information or stop launch updates,{" "}
              <Link href="/contact/">contact the team</Link> or email{" "}
              <a href="mailto:jay@eagleeyesystems.in">jay@eagleeyesystems.in</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
