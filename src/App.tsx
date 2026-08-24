import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Marquee from "./components/Marquee";
import Collection from "./components/Collection";
import CTABanner from "./components/CTABanner";
import LuxuryBanner from "./components/LuxuryBanner";
import BestSellers from "./components/BestSellers";
import ArtBanner from "./components/ArtBanner";
import Testimonial from "./components/Testimonial";
import TrustStrip from "./components/TrustStrip";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import Cursor from "./components/Cursor";
import GrainOverlay from "./components/GrainOverlay";
import ScrollProgress from "./components/ScrollProgress";
import PageLoader from "./components/PageLoader";

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <PageLoader />
      <GrainOverlay />
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Collection />
        <CTABanner />
        <LuxuryBanner />
        <BestSellers />
        <ArtBanner />
        <Testimonial />
        <TrustStrip />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
