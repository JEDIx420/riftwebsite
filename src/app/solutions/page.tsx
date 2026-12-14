import { CaseGrid, Closing } from "@/components/Section";
import { pageMeta } from "@/content/site";

export const metadata = pageMeta(
  "/solutions/",
  "Use cases",
  "Explore AI reconciliation for banking, cloud bills, cybersecurity access reviews and agent-led migrations. Try comparisons with sample records.",
);

export default function SolutionsPage() {
  return (
    <>
      <section className="fade">
        <div className="wrap section">
          <div className="section-top">
            <h1>
              What do you need <em>to check?</em>
            </h1>
            <p className="lead">
              Pick a workflow and compare sample records. See what Rift can flag before you approve a
              transfer, a bill or an agent’s work.
            </p>
          </div>
          <CaseGrid heading="h2" />
        </div>
      </section>
      <Closing />
    </>
  );
}
