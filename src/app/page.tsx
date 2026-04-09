import Hero from "@/components/sections/Hero";
import ThreeWhys from "@/components/sections/ThreeWhys";
import HowItWorks from "@/components/sections/HowItWorks";
import LivingRoomNumber from "@/components/sections/LivingRoomNumber";
import ProofOfYield from "@/components/sections/ProofOfYield";
import ForTheCISO from "@/components/sections/ForTheCISO";
import PatentWall from "@/components/sections/PatentWall";
import CallToAction from "@/components/sections/CallToAction";
import Footer from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ThreeWhys />
      <HowItWorks />
      <LivingRoomNumber />
      <ProofOfYield />
      <ForTheCISO />
      <PatentWall />
      <CallToAction />
      <Footer />
    </>
  );
}
