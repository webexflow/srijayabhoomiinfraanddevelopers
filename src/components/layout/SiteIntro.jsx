import brandLogo from '../../assets/brand/sri-jaya-bhoomi-original.jpeg';
import './site-intro.css';

export default function SiteIntro() {
  return (
    <div className="site-intro" aria-hidden="true">
      <img className="site-intro__logo" src={brandLogo} alt="" fetchPriority="high" />
    </div>
  );
}
