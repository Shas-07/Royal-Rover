import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { LiveBackground } from "@/components/effects/LiveBackground";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { GlobalChallenges } from "@/components/sections/GlobalChallenges";
import { WhatIsDeFi } from "@/components/sections/WhatIsDeFi";
import { WhyBSC } from "@/components/sections/WhyBSC";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { HowToStart } from "@/components/sections/HowToStart";
import { Distribution } from "@/components/sections/Distribution";
import { WorkingFlow } from "@/components/sections/WorkingFlow";
import { Rewards } from "@/components/sections/Rewards";
import { Roadmap } from "@/components/sections/Roadmap";
import { Community } from "@/components/sections/Community";
import { FAQ } from "@/components/sections/FAQ";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <LiveBackground />
      <LoadingScreen />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <GlobalChallenges />
        <WhatIsDeFi />
        <WhyBSC />
        <Ecosystem />
        <HowToStart />
        <Distribution />
        <WorkingFlow />
        <Rewards />
        <Roadmap />
        <Community />
        <FAQ />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
