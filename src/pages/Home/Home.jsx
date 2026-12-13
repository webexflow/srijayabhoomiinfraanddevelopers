import HeroSection from './sections/HeroSection';
import MarqueeTicker from './sections/MarqueeTicker';
import VenturesShowcaseSection from './sections/VenturesShowcaseSection';
import InfrastructureSection from './sections/InfrastructureSection';
import PanoramicDividerSection from './sections/PanoramicDividerSection';
import EnquirySplitSection from './sections/EnquirySplitSection';
import FaqSection from './sections/FaqSection';
import './home.css';

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeTicker />
      <VenturesShowcaseSection />
      <InfrastructureSection />
      <PanoramicDividerSection />
      <EnquirySplitSection />
      <FaqSection />
    </>
  );
}
