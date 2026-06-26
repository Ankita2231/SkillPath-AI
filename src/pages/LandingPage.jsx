import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import FeatureCard from "../components/FeatureCard";
import TestimonialSection from "../components/TestimonialSection";
import CTABanner from "../components/CTABanner";
import Footer from "../components/Footer";

function LandingPage() {
  const features = [
    {
      title: "HTML & CSS",
      description: "Build beautiful and responsive websites."
    },
    {
      title: "JavaScript",
      description: "Learn the language of the web."
    },
    {
      title: "React",
      description: "Build modern user interfaces."
    },
    {
      title: "Node.js",
      description: "Develop powerful backend applications."
    }
  ];

  return (
    <>
      <Navbar />

      <HeroSection />

    <section className="features">
      {features.map((feature) => (
    <FeatureCard
      key={feature.title}
      title={feature.title}
      description={feature.description}
    />
  ))}
      
    </section>


      <TestimonialSection />

      <CTABanner />

      <Footer />
    </>
  );
}

export default LandingPage;