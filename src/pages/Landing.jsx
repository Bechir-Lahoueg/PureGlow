import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import ProductCarousel from '../components/ProductCarousel';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

const Landing = ({ onAnalyzeClick }) => {
  return (
    <div style={{
      background: "linear-gradient(135deg, #fdf6f0 0%, #fef0f5 50%, #f0f4fe 100%)",
      fontFamily: "'Georgia', serif",
    }}>
      <Hero onAnalyzeClick={onAnalyzeClick} />
      <HowItWorks />
      <Features />
      <ProductCarousel />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Landing;
