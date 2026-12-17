import { Policy } from "@/components/Policy";
import { pageMeta } from "@/content/site";

export const metadata = pageMeta(
  "/privacy/",
  "Privacy",
  "How Eagle Eye handles Rift enquiries and website activity, and how local comparisons and browser examples use your data.",
);

export default function PrivacyPage() {
  return (
    <Policy
      updated={{ iso: "2026-12-17", label: "17 December 2026" }}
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
                We’re based in India. We store your work email, selected topic, optional message,
                submission time, purpose and notice version in Cloudflare Workers KV. We need your
                email to reply. We handle enquiries to answer your questions or take steps towards
                an evaluation at your request. Where a legal basis is required we rely on those
                pre-contract steps or our legitimate interest in answering correspondence.
              </p>
              <p>
                Joining the waitlist or choosing Early access gives us permission to email you
                about an invitation. Other enquiries stay separate. You can withdraw at any time.
                New records expire from this store after 365 days. Earlier records need manual
                review. Correspondence may remain while a request, dispute or legal duty is open.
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
                The reconciliation lab compares sample text in your browser. Use invented records only.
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
                sample interactions, form starts, waitlist signups and completed enquiries. Google receives the public
                page address without query parameters, the page title and the type of form or
                action. We also share selected referral sources and recognised campaign codes.
                We keep your email, message and comparison records out of these events.
              </p>
              <p>
                You can decline and still use the whole site. When your browser sends Global
                Privacy Control, analytics stays off even after an earlier opt-in. We remember your choice in this
                browser for 180 days, with the date and notice version. Analytics cookies last
                up to 180 days. Google also receives a browser identifier and technical details
                such as device type and approximate location. Use Cookie settings in the footer
                to change your choice or withdraw permission
                and remove our analytics cookies. Read how{" "}
                <a href="https://policies.google.com/technologies/partner-sites">
                  Google uses information from partner sites
                </a>. Cookie lifetimes are separate from the retention of reports in Google Analytics.
              </p>
              <p>
                Cloudflare processes IP addresses and request details for delivery and protection
                against abuse. We rely on our legitimate interest in operating a reliable service.
                Google and Cloudflare may process information outside your country. Their terms
                describe transfer mechanisms including standard contractual clauses. Contact us
                for the safeguards relevant to your data.
              </p>
            </>
          ),
        },
        {
          id: "requests",
          heading: "Privacy requests",
          body: (
            <p>
              You can ask for access, correction, deletion, restriction or a portable copy,
              object to processing, withdraw consent or raise a grievance. These rights depend
              on applicable law. Withdrawal does not affect earlier lawful use. You may also
              complain to your local data protection authority. To make a request or leave
              the waitlist,{" "}
              email <a href="mailto:jay@eagleeyesystems.in?subject=Rift%20privacy%20request">jay@eagleeyesystems.in</a>{" "}
              from the address you used. For waitlist withdrawal, you can also{" "}
              <a href="mailto:jay@eagleeyesystems.in?subject=Rift%20waitlist%20withdrawal&amp;body=Please%20remove%20this%20address%20from%20Rift%20invitations.">prepare a withdrawal email</a>.
              Review it and press send in your email app. Leave out financial files and credentials.
            </p>
          ),
        },
      ]}
    />
  );
}
