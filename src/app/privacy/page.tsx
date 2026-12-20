import { Badge } from "@/components/ui/badge";
import { SITE } from "@/lib/constants";

export const metadata = {
  title: "Privacy Policy (Draft)",
  description: `Privacy overview for ${SITE.name}.`,
};

export default function PrivacyPage() {
  return (
    <main className="qca-shell max-w-4xl py-14 lg:py-20">
      <Badge tone="neutral" className="mb-4">Draft Policy · Pre-Launch Review</Badge>
      <h1 className="font-display text-4xl font-extrabold text-ink">Privacy Policy</h1>
      <div className="qca-prose mt-8">
        <p>
          {SITE.name} ({SITE.relationship}) collects only the data necessary to deliver courses,
          respond to enquiries, schedule live mentoring in your local timezone and safeguard young
          learners.
        </p>
        <h2>What We Store</h2>
        <ul>
          <li>Account details (name, email, timezone, preferred currency, hashed password)</li>
          <li>Guardian consent records where a learner is under 18</li>
          <li>Course progress, quiz attempts, bookings and enquiry details submitted by you</li>
        </ul>
        <h2>Your Rights</h2>
        <p>
          Users may request access, correction or deletion of personal data by contacting{" "}
          {SITE.contactEmail}. Full GDPR, UK GDPR, COPPA and Australian Privacy Act notices will be
          finalised before commercial launch.
        </p>
      </div>
    </main>
  );
}
