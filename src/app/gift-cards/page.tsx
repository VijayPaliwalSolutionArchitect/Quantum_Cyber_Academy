import { SectionHeading } from "@/components/motion/MotionPrimitives";
import { GiftCardsClient } from "@/components/commerce/GiftCardsClient";

export const metadata = {
  title: "Digital Gift Cards",
  description: "Check balance or issue a Quantum Cyber Academy gift card in GBP, USD, AUD or INR.",
};

export default function GiftCardsPage() {
  return (
    <main className="qca-shell py-14 lg:py-20">
      <SectionHeading
        eyebrow="Gift Learning"
        title={
          <>
            Digital <span className="qca-gradient-text">Gift Cards.</span>
          </>
        }
        description="Local sandbox demo enabled — try looking up QCA-GIFT-DEMO50 or generating a new code."
        className="mb-10"
      />
      <GiftCardsClient />
    </main>
  );
}
