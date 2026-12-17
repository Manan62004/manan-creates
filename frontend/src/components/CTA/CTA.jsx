import "./CTA.css";
import { NavLink } from "react-router-dom";

const CTA = () => {
  return (
    <section className="cta">

      <div className="cta-box">

        <p className="cta-tag">
          LET'S WORK TOGETHER
        </p>

        <h2>
          Ready To Build
          <span>Something Amazing?</span>
        </h2>

        <p className="cta-subtitle">
          Whether you need a premium website or engaging
          video content, MANAN CREATES is here to help bring your ideas
          to life.
        </p>

        <div className="cta-buttons">

  
            <NavLink to="/contact" className="cta-primary text-decoration-none">
            Start Your Project
            </NavLink>


  
            <NavLink to="/about" className="cta-secondary text-decoration-none">
            Discover MANAN CREATES →
            </NavLink>
        </div>

      </div>

    </section>
  );
};

export default CTA;