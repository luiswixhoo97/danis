import { Navbar } from "./components/navbar";
import { Hero } from "./components/hero";
import { ValueProposition } from "./components/value-proposition";
import { Services } from "./components/services";
import { Industries } from "./components/industries";
import { ProofOfTech } from "./components/proof-of-tech";
import { CTA } from "./components/cta";
import { Footer } from "./components/footer";
import { BackgroundNetwork } from "./components/background-network";

export default function Home() {
  return (
    <>
      <BackgroundNetwork />
      <Navbar />
      <main className="relative z-10 flex flex-1 flex-col overflow-x-hidden">
        <Hero />
        <ValueProposition />
        <Services />
        <Industries />
        <ProofOfTech />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
