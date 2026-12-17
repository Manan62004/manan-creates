import "./Services.css";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useState } from "react";
import { NavLink } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const webServices = [
    {
        id: 1,
        icon: "🌐",
        title: "Website Development",
        desc: "Modern, Fast & Responsive",
        
        details: "Modern websites built for speed, usability and business growth.",
        price: "₹2999+",
        features: [
            "Responsive Design",
            "SEO-Friendly Structure",
            "Performance Optimization",
            "WhatsApp Integration"
        ]
    },

    {
        id: 2,
        icon: "🛒",
        title: "E-Commerce",
        desc: "Online Store Solutions",

        details: "Professional online stores designed to help businesses sell online.",
        price: "₹11999+",
        features: [
            "Product Pages",
            "Shopping Cart",
            "Payment Gateway",
            "Responsive Design"
        ]
    },

    {
        id: 3,
        icon: "📱",
        title: "Responsive Design",
        desc: "Perfect on Every Device",

        details: "Websites that provide a smooth experience across phones, tablets and desktops.",
        price: "₹2999+",
        features: [
            "Mobile Responsive",
            "Tablet Optimization",
            "Desktop Optimization",
            "Modern UI"
        ]
    },

    {
        id: 4,
        icon: "⚡",
        title: "Performance",
        desc: "Lightning, Fast Websites",

        details: "Optimization focused on making your website faster and smoother.",
        price: "₹2999+",
        features: [
            "Image Optimization",
            "Faster Loading",
            "Code Optimization",
            "Performance Improvements"
        ]
    },

    {
        id: 5,
        icon: "🔍",
        title: "SEO Friendly",
        desc: "Rank Better on Google",

        details: "SEO-ready website structure to help your business build a stronger online presence.",
        price: "₹2999+",
        features: [
            "SEO-Friendly Structure",
            "Meta Tags",
            "Semantic HTML",
            "Search-Friendly Pages"
        ]
    },

    {
        id: 6,
        icon: "🛠️",
        title: "Maintenance",
        desc: "Support & Updates",

        details: "Ongoing updates and support after your website goes live.",
        price: "Custom",
        features: [
            "Website Updates",
            "Bug Fixes",
            "Content Updates",
            "Technical Support"
        ]
    },
];

const videoServices = [
    {
        id: 1,
        icon: "🎬",
        title: "Video Editing",
        desc: "Professional Editing for Any Platform",

        details: "Professional video editing for YouTube, businesses and digital platforms, focused on clarity, engagement and strong storytelling.",
        price: "₹999+",
        features: [
            "Professional Cuts & Pacing",
            "Audio Enhancement",
            "Color Correction",
            "B-Roll Integration",
            "Transitions & Effects",
            "Captions & Text"
        ]
    },

    {
        id: 2,
        icon: "🎨",
        title: "Color Grading",
        desc: "Professional Cinematic Colors",

        details: "Give your footage a polished and cinematic look with professional color correction and grading.",
        price: "₹1,499+",
        features: [
            "Color Correction",
            "Cinematic Color Grading",
            "Skin Tone Correction",
            "Look Development",
            "LUT-Based Workflow",
            "Final Color Polish"
        ]
    },

    {
        id: 3,
        icon: "✨",
        title: "Motion Graphics",
        desc: "Modern Animations & Transitions",

        details: "Modern motion graphics and animations designed to make your videos more engaging and visually memorable.",
        price: "₹1999+",
        features: [
            "Animated Text",
            "Motion Graphics",
            "Custom Transitions",
            "Logo Animations",
            "Visual Effects",
            "Callout Animations"
        ]
    },

    {
        id: 4,
        icon: "🎵",
        title: "Sound Design",
        desc: "Music + SFX + Audio Enhancement",

        details: "Improve the impact of your videos with clean audio, music, sound effects and professional sound balancing.",
        price: "₹999+",
        features: [
            "Audio Cleanup",
            "Music Selection",
            "Sound Effects",
            "Audio Leveling",
            "Voice Enhancement",
            "Final Audio Mix"
        ]
    },

    {
        id: 5,
        icon: "📱",
        title: "Reels & Shorts",
        desc: "Instagram/Youtube Shorts",

        details: "Short-form videos designed to capture attention quickly and keep viewers engaged.",
        price: "₹999+",
        features: [
            "Dynamic Editing",
            "Animated Captions",
            "Trending Audio Sync",
            "Zoom Cuts",
            "B-Roll & Visual Hooks",
            "SFX & Transitions"
        ]
    },

    {
        id: 6,
        icon: "📢",
        title: "Ads & Promo Videos",
        desc: "Business Ads That Convert Customers",

        details: "Business-focused promotional videos created to showcase your product, service or brand and drive customer attention.",
        price: "₹5,999+",
        features: [
            "Professional Editing",
            "Color Grading",
            "Motion Graphics",
            "Sound Design",
            "Brand Integration",
            "Multiple Aspect Ratios"
        ]
    },

    
]
// const currentServices = mode === "web" ? webServices:videoServices
const Services = ({mode}) => {
    const sectionRef = useRef(null);
    
    const[selectedService,setSelectedService]=useState(null);

    const currentServices = mode === "web" ? webServices:videoServices
    

    useGSAP(()=>{
        const cards = gsap.utils.toArray(".service-card");

        cards.forEach((card,index)=>{
            let x = 0;
            let y = 80;

            if(index===0){
                x = -120;
                y = 0;
            }

            if(index===2){
                x = 120;
                y = 0
            }

            gsap.from(card,{
                opacity: 0,
                x,
                y,

                duration: 1,
                ease: "power3.out",
                delay: index * 0.12,

                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play"
                }
            });
        });
    }, {scope: sectionRef});


    return(
        <section ref={sectionRef} className="services">
            
            <div className="services-header">
                <p className="services-tag">SERVICES</p>

                <h2>
                    What I Can
                    <span>Build For You</span>
                </h2>

                {/* <p className="services-subtitle">
                    Premium Websites crafted for speed, design and business growth.
                </p> */}
                <p className="services-subtitle">
                {mode === "web"
                ? "Crafting premium websites, web apps and digital experiences."
                : "Creating cinematic videos, reels and ads that make your brand stand out."
                }
            </p>
            </div>

            <div className="services-grid">
               {currentServices.map((service) => (

    <div
        className={`service-card ${
            selectedService?.id === service.id ? "expanded" : ""
        }`}
        key={service.id}
        onClick={()=>setSelectedService(
            selectedService?.id === service.id
            ? null
            : service
        )}
    >

        <div className="service-icon">
            {service.icon}
        </div>

        <h3>
            {service.title}
        </h3>

        <p>
            {service.desc}
        </p>

        <button>
            {selectedService?.id === service.id
                ? "Show Less ↑"
                : "Learn More ➡️"
            }
        </button>


        {/* DETAILS */}

        {selectedService?.id === service.id && (

            <div className="service-details">

                <p className="service-details-text">
                    {service.details}
                </p>


                <div className="service-details-content">

                    <h4>
                        What's Included
                    </h4>

                    <ul>

                        {service.features.map(
                            (feature, index) => (

                                <li key={index}>
                                    ✓ {feature}
                                </li>

                            )
                        )}

                    </ul>

                </div>


                <div className="service-details-bottom">

                    <div>
                        <span>
                            Starting From
                        </span>

                        <strong>
                            {service.price}
                        </strong>
                    </div>

                        <NavLink 
                        to="/contact" 
                        onClick={(e)=>e.stopPropagation()}
                        className="details-cta 
                        text-decoration-none"

                        >
                        Let's Discuss →
                        </NavLink>

                </div>

            </div>
        )}

    </div>
))}
            </div>

           
        </section>
    )
}

export default Services