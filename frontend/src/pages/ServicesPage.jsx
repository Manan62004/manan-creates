import "./ServicesPage.css";
import { useState,useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const webServices = [
    {
        id: 1,
        icon: "🌐",
        title: "Website Development",
        desc: "Modern websites built for speed, usability and business growth.",

        slug: "website-development",
    },
    {
        id: 2,
        icon: "🛒",
        title: "E-Commerce",
        desc: "Online stores designed to turn visitors into customers.",

        slug: "e-commerce",

    },
    {
        id: 3,
        icon: "📱",
        title: "Responsive Design",
        desc: "A seamless experience across phones, tablets and desktops.",

        slug: "responsive-design",
    },
    {
        id: 4,
        icon: "⚡",
        title: "Performance",
        desc: "Fast-loading websites that keep visitors engaged.",

        slug: "performance",
    },
    {
        id: 5,
        icon: "🔍",
        title: "SEO Friendly",
        desc: "A stronger online presence with SEO-ready structure.",

        slug: "seo-friendly",
    },
    {
        id: 6,
        icon: "🛠️",
        title: "Maintenance & Support",
        desc: "Updates and support even after your website goes live.",

        slug: "maintenance-support",
    },
];

const videoServices = [
    {
        id: 1,
        icon: "🎬",
        title: "Video Editing",
        desc: "Professional editing for YouTube, businesses and digital platforms.",

        slug: "video-editing",
    },
    {
        id: 2,
        icon: "🎨",
        title: "Color Grading",
        desc: "Cinematic colors that give your videos a polished look.",

        slug:"color-grading",
    },
    {
        id: 3,
        icon: "✨",
        title: "Motion Graphics",
        desc: "Modern animations and transitions that make content stand out.",

        slug: "motion-graphics",
    },
    {
        id: 4,
        icon: "🎵",
        title: "Sound Design",
        desc: "Music, SFX and audio enhancement for better engagement.",

        slug: "sound-design",
    },
    {
        id: 5,
        icon: "📱",
        title: "Reels & Shorts",
        desc: "Engaging short-form content for Instagram and YouTube.",

        slug: "reels-shorts",
    },
    {
        id: 6,
        icon: "📢",
        title: "Ads & Promo Videos",
        desc: "Business-focused videos designed to grab attention.",

        slug: "ads-promo",
    },
];


const webPricing = [
    {
        id: 1,
        name: "Starter",
        price: "₹3,000 – ₹10,000",
        desc: "For individuals and small businesses getting started online.",
        features: [
            "1–5 Pages",
            "Responsive Design",
            "Contact Form",
            "WhatsApp Integration",
            "Basic Business Website",
        ],
    },

    {
        id: 2,
        name: "Business",
        price: "₹12,000 – ₹35,000",
        desc: "For businesses that need a stronger digital presence.",
        popular: true,
        features: [
            "5–15 Pages",
            "Advanced UI/UX",
            "Basic E-Commerce",
            "Payment Gateway",
            "Blog Integration",
            "SEO Basics",
            "Speed Optimization",
        ],
    },

    {
        id: 3,
        name: "Advanced",
        price: "₹40,000+",
        desc: "For custom applications and complex business requirements.",
        features: [
            "Custom Web Applications",
            "User Login & Dashboard",
            "API Integrations",
            "Database Systems",
            "Advanced Animations",
            "Advanced Security",
        ],
    },
];


const videoPricing = [
    {
        id: 1,
        name: "Reels",
        price: "₹999+",
        desc: "Short-form content for social media.",
        features: [
            "Video Editing",
            "Captions",
            "Music",
            "Basic Effects",
        ],
    },

    {
        id: 2,
        name: "YouTube",
        price: "₹2,999+",
        desc: "Professional editing for long-form content.",
        popular: true,
        features: [
            "Professional Editing",
            "Audio Enhancement",
            "Color Correction",
            "Transitions",
            "Captions",
        ],
    },

    {
        id: 3,
        name: "Business Promo",
        price: "₹5,999+",
        desc: "Promotional videos designed for businesses.",
        features: [
            "Professional Editing",
            "Color Grading",
            "Motion Graphics",
            "Sound Design",
            "Multiple Revisions",
        ],
    },
];



const faqs = [
    {
        id: 1,
        question: "What services does MANAN CREATES offer?",
        answer:
            "MANAN CREATES provides modern web development, responsive websites, e-commerce solutions, video editing, reels, motion graphics, color grading and promotional content."
    },

    {
        id: 2,
        question: "How much does a project cost?",
        answer:
            "Pricing depends on the project requirements. Website projects start from ₹3,000+, while video editing starts from ₹999+. You can get in touch to discuss your exact requirements."
    },

    {
        id: 3,
        question: "How long does a project take?",
        answer:
            "The timeline depends on the size and complexity of the project. A clear timeline will be discussed before the project begins."
    },

    {
        id: 4,
        question: "Can I request changes after seeing the first version?",
        answer:
            "Yes. Feedback and revisions are part of the process. The number of revisions can depend on the project or package."
    },

    {
        id: 5,
        question: "Do you work with individuals and small businesses?",
        answer:
            "Yes. MANAN CREATES works with individuals, creators and businesses looking to build a stronger digital presence."
    },

    {
        id: 6,
        question: "Can you maintain my website after it's completed?",
        answer:
            "Yes. Website updates, bug fixes, content changes and ongoing technical support can be provided after launch."
    },

    {
        id: 7,
        question: "How do I start a project?",
        answer:
            "Simply use the Let's Talk or Start Your Project button and share your requirements. We'll discuss the project and figure out the right approach."
    },

    {
        id: 8,
        question: "Do you only create websites?",
        answer:
            "No. MANAN CREATES also provides creative video services including editing, color grading, motion graphics, sound design and short-form content."
    }
];


const ServicesPage = () => {
    const navigate = useNavigate();

    const[openFAQ,setOpenFAQ]=useState(null)
    
    const [mode, setMode] = useState("web");

    const location = useLocation();

    useEffect(()=>{
        const hash = location.hash;

        if(!hash) return;

        const isVideoService = videoServices.some(
            service => `#${service.slug}` ===  hash
        );

        const isWebService = webServices.some(
            service => `#${service.slug}` === hash
        );

        if(isVideoService){
            setMode("video");
        }else if(isWebService){
            setMode("web")
        }

        setTimeout(()=>{
            const element = document.getElementById(
                hash.substring(1)
            );

            if(element){
                element.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }
        },200)
    },[location.hash])

    const currentServices =
        mode === "web"
            ? webServices
            : videoServices;

    const currentPricing =
        mode === "web"
            ? webPricing
            : videoPricing;


    return (
        <section className={`services-page ${mode}-mode`}>

            {/* ================= HEADER ================= */}

            <div className="services-page-header">

                <p className="services-page-tag">
                    SERVICES
                </p>

                <h1>
                    What Can I Create
                    <span>For Your Business?</span>
                </h1>

                <p className="services-page-subtitle">
                    Digital experiences and creative content
                    designed around your business goals.
                </p>

            </div>


            {/* ================= MODE SWITCH ================= */}

            <div className="services-mode">

                <button
                    className={mode === "web" ? "active" : ""}
                    onClick={() => setMode("web")}
                >
                    🌐 Web Development
                </button>

                <button
                    className={mode === "video" ? "active" : ""}
                    onClick={() => setMode("video")}
                >
                    🎬 Video Editing
                </button>

            </div>


            {/* ================= SERVICES ================= */}

            <div className="services-work-header">

                <p>
                    WHAT I OFFER
                </p>

                <h2>
                    {mode === "web"
                        ? "Web Development"
                        : "Video Services"
                    }
                </h2>

            </div>


            <div className="services-page-grid">

                {currentServices.map((service) => (

                    <div
                        className="service-card"

                        id={service.slug}
                        key={service.id}
                    >

                        <div className="services-page-icon">
                            {service.icon}
                        </div>

                        <h3>
                            {service.title}
                        </h3>

                        <p>
                            {service.desc}
                        </p>

                        <button onClick={() => navigate("/contact")}>
                            Let's Discuss →
                        </button>

                    </div>

                ))}

            </div>


            {/* ================= PRICING ================= */}

            <div className="pricing-section" id="pricing-section">

                <div className="pricing-header">

                    <p>
                        SIMPLE & TRANSPARENT PRICING
                    </p>

                    <h2>
                        Choose What Fits
                        <span>Your Business</span>
                    </h2>

                    <p>
                        Every project is different. Choose a starting
                        package or talk to me about your requirements.
                    </p>

                </div>


                <div className="pricing-grid">

                    {currentPricing.map((plan) => (

                        <div
                            className={`pricing-card ${
                                plan.popular ? "popular" : ""
                            }`}
                            key={plan.id}
                        >

                            {plan.popular && (
                                <div className="popular-badge">
                                    MOST POPULAR
                                </div>
                            )}


                            <h3>
                                {plan.name}
                            </h3>

                            <div className="pricing-price">
                                {plan.price}
                            </div>

                            <p className="pricing-desc">
                                {plan.desc}
                            </p>


                            <ul>

                                {plan.features.map((feature, index) => (

                                    <li key={index}>
                                        ✓ {feature}
                                    </li>

                                ))}

                            </ul>


                            <button onClick={() => navigate("/contact")}>
                                Let's Discuss →
                            </button>

                        </div>

                    ))}

                </div>


                {/* CUSTOM PROJECT */}

                <div className="custom-project">

                    <h3>
                        Need Something Custom?
                    </h3>

                    <p>
                        Have a specific requirement that doesn't fit
                        these packages? Tell me what you need and
                        I'll suggest the right solution.
                    </p>

                    <button onClick={() => navigate("/contact")}>
                        Let's Talk →
                    </button>

                </div>

            </div>


            {/* ================= FAQ ================= */}

<div className="faq-section" id="faq">

    <div className="faq-header">

        <p>
            FAQ
        </p>

        <h2>
            Got Questions?
            <span>I've Got Answers.</span>
        </h2>

        <p>
            A few things you may want to know before
            starting a project with MANAN CREATES.
        </p>

    </div>


    <div className="faq-list">

        {faqs.map((faq) => (

            <div
                className={`faq-item ${
                    openFAQ === faq.id ? "open" : ""
                }`}
                key={faq.id}
            >

                <button
                    className="faq-question"
                    onClick={() =>
                        setOpenFAQ(
                            openFAQ === faq.id
                                ? null
                                : faq.id
                        )
                    }
                >

                    <span>
                        {faq.question}
                    </span>

                    <span className="faq-icon">
                        {openFAQ === faq.id
                            ? "−"
                            : "+"
                        }
                    </span>

                </button>


                {openFAQ === faq.id && (

                    <div className="faq-answer">

                        <p>
                            {faq.answer}
                        </p>

                    </div>

                )}

            </div>

        ))}

    </div>

</div>

        </section>
    );
};

export default ServicesPage;