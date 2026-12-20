import { Badge } from "@/components/ui/badge";
import { SITE } from "@/lib/constants";

export const metadata = {
  title: "Terms of Use & IP Licence (Draft)",
  description: `Terms of use and content licensing for ${SITE.name}.`,
};

export default function TermsPage() {
  return (
    <main className="qca-shell max-w-4xl py-14 lg:py-20">
      <Badge tone="neutral" className="mb-4">Draft Terms · Pre-Launch Review</Badge>
      <h1 className="font-display text-4xl font-extrabold text-ink">Terms of Use</h1>
      <div className="qca-prose mt-8">
        <h2>Personal Learning Licence</h2>
        <p>
          All course videos, lesson notes, code templates, worksheets and assessments remain the
          intellectual property of {SITE.name} or their respective attributed mentors. Purchases
          grant a personal, non-transferable learning licence; redistribution or commercial resale
          is prohibited.
        </p>
        <h2>Academic Scope</h2>
        <p>
          Course pathways align with international curricula (UK GCSE/A-Level, US AP, AU HSC/ATAR)
          for educational support. {SITE.name} is an independent academy operated by {SITE.operator}{" "}
          and does not claim official examination-board affiliation unless formally stated.
        </p>
      </div>
    </main>
  );
}
