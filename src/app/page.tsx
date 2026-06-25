import { Header } from "@/components/landing/Header";
import { LandingPage } from "@/components/landing/LandingPage";
import { ScrollAnimations } from "@/components/landing/ScrollAnimations";
import { WhatsAppFloatingButton } from "@/components/whatsapp-floating-button";
import { getStructuredData } from "@/lib/site";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getStructuredData()).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <LandingPage />
      <WhatsAppFloatingButton />
      <ScrollAnimations />
    </>
  );
}
