import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import BrandsSection from "@/components/BrandsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import CarCollection from "@/components/CarCollection";
import LifestyleSection from "@/components/LifestyleSection";
import LuxuryStory from "@/components/LuxuryStory";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <BrandsSection />
      <WhyChooseUs />
      <CarCollection />
      <LifestyleSection />
      <LuxuryStory />
      <Footer />
    </div>
  );
};

export default Index;
