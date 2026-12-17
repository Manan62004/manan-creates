
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./FeatureDetails.css";

const featureData = [
  {
    id: 1,
    icon: "🎨",
    title: "Modern Design",
    short: "Creative designs that make your brand stand out.",
    web: {
      description:
        "We create clean, modern and visually engaging websites that communicate your brand identity and make a strong first impression.",
      benefits: [
        "Premium and professional layouts",
        "Consistent colours and typography",
        "Smooth animations and interactions",
        "Easy-to-understand navigation",
      ],
      deliverables: [
        "Custom website UI",
        "Responsive page layouts",
        "Brand-focused visual design",
      ],
    },
    video: {
      description:
        "We create visually engaging video edits with a consistent style that helps your content stand out and communicate your message.",
      benefits: [
        "Creative transitions and effects",
        "Consistent visual storytelling",
        "Professional typography",
        "Attention-grabbing compositions",
      ],
      deliverables: [
        "Custom video editing",
        "Titles and motion graphics",
        "Social media-ready visuals",
      ],
    },
  },
  {
    id: 2,
    icon: "🚀",
    title: "Fast Delivery",
    short: "Your project delivered with a clear timeline.",
    web: {
      description:
        "We follow a structured development process to keep your website project moving without compromising essential quality checks.",
      benefits: [
        "Clear project milestones",
        "Regular progress updates",
        "Organised development workflow",
        "Testing before delivery",
      ],
      deliverables: [
        "Project timeline",
        "Development updates",
        "Final website handover",
      ],
    },
    video: {
      description:
        "We plan the editing workflow around your content and agreed deadlines so that you know when to expect each version.",
      benefits: [
        "Editing milestones",
        "Planned review rounds",
        "Organised feedback process",
        "Final export checks",
      ],
      deliverables: [
        "Editing schedule",
        "Preview version",
        "Final video files",
      ],
    },
  },
  {
    id: 3,
    icon: "📱",
    title: "Mobile Friendly",
    short: "A smooth experience across screen sizes.",
    web: {
      description:
        "Your website should work smoothly on mobile phones, tablets, laptops and desktops. We design responsive layouts that adapt to different screens.",
      benefits: [
        "Responsive layouts",
        "Mobile-friendly navigation",
        "Readable text and comfortable spacing",
        "Touch-friendly buttons and controls",
      ],
      deliverables: [
        "Mobile layout",
        "Tablet layout",
        "Desktop layout",
        "Cross-device testing",
      ],
    },
    video: {
      description:
        "Your video content is prepared for the platforms and screen formats you need, including vertical and horizontal formats.",
      benefits: [
        "Vertical video formats",
        "Horizontal video formats",
        "Platform-specific framing",
        "Readable captions on mobile",
      ],
      deliverables: [
        "9:16 vertical exports",
        "16:9 landscape exports",
        "Platform-ready versions",
      ],
    },
  },
  {
    id: 4,
    icon: "💻",
    title: "Business Growth",
    short: "Digital experiences designed around your goals.",
    web: {
      description:
        "A business website should do more than look attractive. It should explain your services, build trust and make it easier for customers to contact you.",
      benefits: [
        "Clear calls to action",
        "Service and product presentation",
        "Contact and enquiry options",
        "Trust-building content structure",
      ],
      deliverables: [
        "Business-focused website",
        "Enquiry or contact sections",
        "Service presentation pages",
      ],
    },
    video: {
      description:
        "Purposeful video content can help businesses explain their products, introduce their services and communicate with their audience.",
      benefits: [
        "Product and service promotion",
        "Brand storytelling",
        "Social media content",
        "Consistent brand presentation",
      ],
      deliverables: [
        "Promotional videos",
        "Product videos",
        "Brand introduction videos",
      ],
    },
  },
  {
    id: 5,
    icon: "💛",
    title: "24/7 Support",
    short: "Support and guidance after project delivery.",
    web: {
      description:
        "Project delivery should not leave you confused about what comes next. We provide an agreed support process to help with questions and post-launch issues.",
      benefits: [
        "Help with website-related queries",
        "Guidance after launch",
        "Bug reporting and troubleshooting",
        "Clear communication",
      ],
      deliverables: [
        "Post-delivery guidance",
        "Support contact process",
        "Agreed maintenance options",
      ],
    },
    video: {
      description:
        "We keep communication open during the agreed project and revision period so you can share feedback and resolve delivery-related questions.",
      benefits: [
        "Feedback coordination",
        "Export and file guidance",
        "Revision communication",
        "Delivery assistance",
      ],
      deliverables: [
        "Revision support",
        "Final file assistance",
        "Project handover guidance",
      ],
    },
  },
  {
    id: 6,
    icon: "⚡",
    title: "High Performance",
    short: "Optimised digital experiences that feel smooth.",
    web: {
      description:
        "We pay attention to performance so your website loads efficiently and interactions feel smooth. Performance depends on hosting, content and third-party services too.",
      benefits: [
        "Optimised images and assets",
        "Efficient frontend code",
        "Performance-conscious animations",
        "Basic loading and usability checks",
      ],
      deliverables: [
        "Performance review",
        "Asset optimisation",
        "Responsive functionality checks",
      ],
    },
    video: {
      description:
        "We prepare video exports with suitable resolution, format and compression based on the intended platform and usage.",
      benefits: [
        "Platform-appropriate export settings",
        "Balanced file size and quality",
        "Audio and visual checks",
        "Consistent output formats",
      ],
      deliverables: [
        "Optimised video exports",
        "Platform-ready files",
        "Final quality review",
      ],
    },
  },
];

function FeatureCard({ feature,category, onClick }) {
    const details = feature[category];
  return (
    <button
      type="button"
      className="feature-detail-card"
      onClick={() => onClick(feature)}
    >
      <span className="feature-detail-icon">{feature.icon}</span>

      <span className="feature-detail-card-content">
        <span className="feature-detail-card-title">
          {feature.title}
        </span>

        <span className="feature-detail-card-description">
          {details.description}
        </span>

        <span className="feature-detail-link">
          Explore feature <span>↗</span>
        </span>
      </span>
    </button>
  );
}

function FeatureModal({ feature, category, onClose }) {
  if (!feature) return null;

  const details = feature[category];

  return (
    <div
      className="feature-modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="feature-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="feature-modal-title"
      >
        <button
          className="feature-modal-close"
          onClick={onClose}
          aria-label="Close feature details"
        >
          ×
        </button>

        <div className="feature-modal-icon">
          {feature.icon}
        </div>

        <span className="feature-eyebrow">
          MANAN CREATES / OUR FEATURES
        </span>

        <h2 id="feature-modal-title">{feature.title}</h2>

        <p className="feature-modal-description">
          {details.description}
        </p>

        <div className="feature-modal-columns">
          <div>
            <h3>What you get</h3>
            <ul>
              {details.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Our deliverables</h3>
            <ul>
              {details.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <NavLink to="/contact" 
        className="feature-modal-cta"
        onClick={onClose}>
            Discuss your project <span>↗️</span>
        </NavLink>
      </div>
    </div>
  );
}

export default function FeatureDetails() {
  const [category, setCategory] = useState("web");
  const [selectedFeature, setSelectedFeature] = useState(null);

  useEffect(() => {
    function handleEscape(e) {
      if (e.key === "Escape") {
        setSelectedFeature(null);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedFeature ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedFeature]);

  return (
    <main className="feature-details-page">
      <section className="feature-details-hero">
        <div className="feature-details-glow" />

        <div className="feature-details-heading">
          <span className="feature-eyebrow">
            THE MANAN CREATES EXPERIENCE
          </span>

          <h1>
            Details that make
            <br />
            <span>the difference.</span>
          </h1>

          <p>
            We combine thoughtful design, creative execution and
            reliable support to build digital experiences that
            work for your goals.
          </p>
        </div>

        <div className="feature-category-switch">
          <button
            className={category === "web" ? "active" : ""}
            onClick={() => {
              setCategory("web");
              setSelectedFeature(null);
            }}
          >
            Web Development
          </button>

          <button
            className={category === "video" ? "active" : ""}
            onClick={() => {
              setCategory("video");
              setSelectedFeature(null);
            }}
          >
            Video Editing
          </button>
        </div>

        <div className="feature-details-grid">
          {featureData.map((feature) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
              category={category}
              onClick={setSelectedFeature}
            />
          ))}
        </div>

        <div className="feature-details-bottom">
          <span>DESIGNED WITH PURPOSE.</span>
          <span>BUILT TO MAKE AN IMPACT.</span>
        </div>
      </section>

      <FeatureModal
        feature={selectedFeature}
        category={category}
        onClose={() => setSelectedFeature(null)}
      />
    </main>
  );
}
