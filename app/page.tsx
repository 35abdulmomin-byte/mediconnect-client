import DoctorCTA from "@/components/home/DoctorCTA";
import FeaturedDoctors from "@/components/home/FeaturedDoctors";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import Specialties from "@/components/home/Specialties";
import Ticker from "@/components/home/Ticker";
import WhyChoose from "@/components/home/WhyChoose";
import MotionProvider from "@/components/MotionProvider";

export default function HomePage() {
  return (
    <MotionProvider>
      <Hero />
      <Ticker />
      <Specialties />
      <FeaturedDoctors />
      <HowItWorks />
      <WhyChoose />
      <DoctorCTA />
    </MotionProvider>
  );
}