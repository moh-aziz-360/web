import { Hero } from "@/components/home/Hero";
import { CredibilityBar } from "@/components/home/CredibilityBar";
import { CoreServices } from "@/components/home/CoreServices";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { ProcessPreview } from "@/components/home/ProcessPreview";
import { WhyAziNxt } from "@/components/home/WhyAziNxt";
import { Faq } from "@/components/home/Faq";
import { ConversionCta } from "@/components/home/ConversionCta";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "Home",
  "Turning business challenges into powerful digital solutions.",
);

export default function Home() {
  return (
    <>
      <Hero />
      <CredibilityBar />
      <CoreServices />
      <FeaturedWork />
      <ProcessPreview />
      <WhyAziNxt />
      <Faq />
      <ConversionCta />
    </>
  );
}