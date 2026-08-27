import Nav from "@/components/Nav";
import NeoHero from "@/components/NeoHero";
import NeoMarquee from "@/components/NeoMarquee";
import NeoBenefits from "@/components/NeoBenefits";
import MoreThanABottle from "@/components/MoreThanABottle";
import FlavorHero from "@/components/FlavorHero";
import WhyChoose from "@/components/WhyChoose";
import SocialProof from "@/components/SocialProof";
import CtaSection from "@/components/CtaSection";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <main>
      {/* ① Navigation — yellow sticky bar like Pepsi reference */}
      <Nav />

      {/* ② Hero — magenta BG, big title, floating bottles, starburst */}
      <NeoHero />

      {/* ③ Marquee strip — black zigzag band */}
      <NeoMarquee />

      {/* ④ Benefits — lime green section, 4 circular cards */}
      <NeoBenefits />

      {/* ⑤ More than a bottle — stats + feature list (like "More than a can") */}
      <MoreThanABottle />

      {/* ⑥ Flavor wall — interactive rasa switcher */}
      <FlavorHero />

      {/* ⑦ Why choose bu.bucha — split photo + list */}
      <WhyChoose />

      {/* ⑧ Social proof / testimonials — dark section */}
      <SocialProof />

      {/* ⑨ CTA — big magenta card */}
      <CtaSection />

      {/* ⑩ Footer — "FULL OF CULTURE" + bottle parade */}
      <SiteFooter />
    </main>
  );
}
