import { useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {NavLink} from "react-router-dom"
import "./Templates.css";

function Templates() {

  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Business",
    "E-Commerce",
    "Portfolio",
    "Landing Page"
  ];

  const templates = [
    {
      id: 1,
      name: "Business Template",
      category: "Business",
      description: "A clean and professional website for businesses.",
    },
    {
      id: 2,
      name: "E-Commerce Template",
      category: "E-Commerce",
      description: "A modern online store layout for products and brands.",
    },
    {
      id: 3,
      name: "Creator Portfolio",
      category: "Portfolio",
      description: "A creative portfolio for designers and creators.",
    },
    {
      id: 4,
      name: "Modern Landing Page",
      category: "Landing Page",
      description: "A focused landing page for products and services.",
    }
  ];

  const filteredTemplates =
    activeCategory === "All"
      ? templates
      : templates.filter(
          (template) => template.category === activeCategory
        );

  return (
    <div className="templates-page">

      {/* Hero */}

      <section className="templates-hero">

        <span className="templates-eyebrow">
          <Sparkles size={14} />
          MANAN CREATES
        </span>

        <h1>
          Start with a design.
          <br />
          <span>Make it yours.</span>
        </h1>

        <p>
          Choose a professionally designed website and
          customize it around your business, brand and goals.
        </p>

      </section>


      {/* Categories */}

      <section className="template-categories">

        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? "category-btn active"
                : "category-btn"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}

      </section>


      {/* Templates */}

      <section className="templates-grid">

        {filteredTemplates.map((template) => (

          <article
            className="template-card"
            key={template.id}
          >

            <div className="template-preview">

              <div className="coming-soon">
                <span>COMING SOON</span>
              </div>

            </div>


            <div className="template-content">

              <div>
                <span className="template-category">
                  {template.category}
                </span>

                <h2>{template.name}</h2>

                <p>{template.description}</p>
              </div>

              <button className="preview-btn">
                Preview
                <ArrowUpRight size={16} />
              </button>

            </div>

          </article>

        ))}

      </section>


      {/* Custom Design */}

      <section className="custom-template">

        <div>
          <span className="custom-label">
            NEED SOMETHING DIFFERENT?
          </span>

          <h2>
            Can't find the right template?
          </h2>

          <p>
            Tell me what you need and I'll create a
            website around your idea.
          </p>
        </div>

        <button className="custom-btn">
          <NavLink className="custom-btn" to="/contact">
          Request Custom Design
          <ArrowUpRight size={17} />
          </NavLink>
        </button>

      </section>

    </div>
  );
}

export default Templates;