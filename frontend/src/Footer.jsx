import "./Footer.css";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      
      <div className="footer-top">

        <div className="footer-brand">

          <h2>MANAN CREATES</h2>
          
          <p>
            Building Premium Websites &
            Creative Video Experiences.
          </p>
          
          <div className="footer-social">

            <a href="mailto:mananguupta@gmail.com">📧 Email</a>

            <a href="https://www.linkedin.com/in/mananguptadev/">💼 LinkedIn</a>

            <a href="https://github.com/Manan62004">💻 GitHub</a>

            <a href="https://wa.me/917876464096">📱 WhatsApp</a>

          </div>

        </div>

      </div>

      <div className="footer-grid">

        {/* Services */}

        <div className="footer-column footer-services">


          <h3>Services</h3>
          
          <div className="footer-service-groups">
            
            <div>

              <h4>Web</h4>

              <NavLink to="/services#website-development">Website Development</NavLink>
              <NavLink to="/services#e-commerce">E-Commerce</NavLink>
              <NavLink to="/services#responsive-design">Responsive Design</NavLink>
              {/* <a href="#">UI/UX Design</a> */}
              <NavLink to="/services#performance">Performance</NavLink>
              <NavLink to="/services#seo-friendly">SEO Friendly</NavLink>
              <NavLink to="/services#maintenance-support">Maintenance & Support</NavLink>

            </div>

            <div>

              <h4>Video</h4>

              <NavLink to="/services#video-editing">Video Editing</NavLink>
              <NavLink to="/services#color-grading">Color Grading</NavLink>
              <NavLink to="/services#motion-graphics">Motion Graphics</NavLink>
              <NavLink to="/services#sound-design">Sound Design</NavLink>
              <NavLink to="/services#reels-shorts">Reels & Shorts</NavLink>
              <NavLink to="/services#ads-promo">Ads & Promo Videos</NavLink>
            </div>

        </div>

        </div>

        {/* Projects */}

        <div className="footer-column">

          <h3>Projects</h3>

          <a href="#">FreshKart</a>

          <a href="#">Weather App</a>

          <a href="#">Portfolio</a>

          <a href="#">Coming Soon</a>

          <a href="#">More Projects</a>

        </div>

        {/* Company */}

        <div className="footer-column">

          <h3>Company</h3>

          <NavLink to="/about#about-person">About Me</NavLink>

          <NavLink to="/about#my-journey">My Journey</NavLink>

          <NavLink to="/about#skills">Skills</NavLink>

          <NavLink to="/about#about-process">Process</NavLink>

          <NavLink to="/features">The Ecosystem</NavLink>

          {/* <a href="#">Testimonials</a> */}

        </div>

        {/* Support */}

        <div className="footer-column">

          <h3>Support</h3>

          <NavLink to="/services#faq">FAQ</NavLink>

          <NavLink to="/contact">Contact</NavLink>

          <NavLink to="/contact">Book A Cell</NavLink>

          <NavLink to="/privacy-policy">Privacy Policy</NavLink>

          <NavLink to="/terms-conditions">Terms & Conditions</NavLink>

        </div>

        {/* Resources */}

        <div className="footer-column">

          <h3>Resources</h3>

          {/* <a href="#">Blog</a>

          <a href="#">Free UI Resources</a>

          <a href="#">Case Studies</a> */}

          <NavLink to="/services#pricing-section">Pricing</NavLink>

        </div>

        {/* Connect */}

        <div className="footer-column">

          <h3>Connect</h3>

          <a href="#">Instagram</a>

          <a href="#">YouTube</a>

          <a href="https://www.linkedin.com/in/mananguptadev/">LinkedIn</a>

          <a href="#">GitHub</a>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 Manan Creates
        </p>

        <p>
          Crafted with ❤️ using React + GSAP
        </p>

          <a className="back-to-top" href="#">↑ Back To Top</a>
        

      </div>

    </footer>
  );
};

export default Footer;