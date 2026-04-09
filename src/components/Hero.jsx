import thaliImage from '../assets/thali.png'; // Change .jpg to .png if needed
import snacksImage from '../assets/snacks.jpg'; // Change .jpg to .png if needed

function Hero() {
  return (
    <div className="hero-section">
      {/* Container holding both of YOUR images */}
      <div className="hero-image-split">
        <img src={thaliImage} alt="Keshav Traditional Thali" className="hero-img-half" />
        <img src={snacksImage} alt="Keshav Cafe Snacks" className="hero-img-half" />
      </div>
      
      <div className="hero-text">
        <h1>Pure Veg. Pure Joy.</h1>
        <p>Authentic Swaminarayan Thalis & your favorite street-style snacks.</p>
      </div>
    </div>
  );
}

export default Hero;