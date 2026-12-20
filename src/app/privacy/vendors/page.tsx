import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "Subprocessors & Vendors",
  description: "Transparency register of external infrastructure and processing vendors.",
};

const VENDORS = [
  { name: "PostgreSQL Host (Prod Target)", role: "Primary database & PITR backups", region: "UK / EU (selected at launch)", status: "Planned" },
  { name: "Stripe / Razorpay / PayPal", role: "Payment processing, SCA/3DS2 & tax", region: "Global / Market-specific", status: "Adapter Ready" },
  { name: "Mux / Cloudflare Stream", role: "Signed adaptive video delivery", region: "Global CDN", status: "Adapter Ready" },
  { name: "Resend", role: "Transactional email & reminders", region: "US / EU", status: "Adapter Ready" },
  { name: "Local SQLite (Dev Only)", role: "Development database (non-production)", region: "Local Machine", status: "Active (Dev)" },
];

export default function VendorsPage() {
  return (
    <main className="qca-shell max-w-4xl py-14 lg:py-20">
      <Badge tone="cyan" className="mb-4">CMP-04 Transparency Register</Badge>
      <h1 className="font-display text-4xl font-extrabold text-ink">Subprocessors &amp; Vendors</h1>
      <p className="mt-3 text-sm text-ink-muted">
        Complete vendor transparency list updated whenever production processors are activated.
      </p>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-navy-850/80">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-line bg-navy-800 uppercase text-ink-muted">
            <tr>
              <th className="px-4 py-3">Vendor</th>
              <th className="px-4 py-3">Purpose</th>
              <th className="px-4 py-3">Data Region</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/60">
            {VENDORS.map((v) => (
              <tr key={v.name}>
                <td className="px-4 py-3 font-bold text-ink">{v.name}</td>
                <td className="px-4 py-3 text-ink-secondary">{v.role}</td>
                <td className="px-4 py-3 text-ink-muted">{v.region}</td>
                <td className="px-4 py-3"><Badge tone="neutral">{v.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
