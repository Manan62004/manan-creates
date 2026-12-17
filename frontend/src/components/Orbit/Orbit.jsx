import logo from "../../assets/images/logo.png"
import "./Orbit.css"
import {useGSAP} from "@gsap/react"
import gsap from "gsap";
import { NavLink } from "react-router-dom";
// import { useState } from "react";

import { useRef,useState } from "react";



const Orbit = ({mode,setMode}) => {

    
    const[selectedPlanet,setSelectedPlanet]=useState(null);

    const orbitRef = useRef(null);

    const orbitAnimation = useRef(null);

    useGSAP(() =>{

    orbitAnimation.current = gsap.to(
        orbitRef.current,
        {
            rotation: 360,
            duration: 30,
            repeat: -1,
            ease: "none",
            transformOrigin: "50% 50%",

            onUpdate(){
                const rotation = gsap.getProperty(
                    orbitRef.current,
                    "rotation"
                );

                gsap.set(".planet",{
                    rotation: -rotation
                });
            }
        });
    },[]);



    const planets = [
        {
            id:1, 
            icon: "📱", 
            title: "Mobile Friendly", 
            description: "Your website will look and work beautifully on phones, tablets and desktops.",
            angle: 0, 
            radius:280, 
            color: "#61DAFB"
        },

        {
            id:2, 
            icon: "🎨", 
            title: "Modern Design", 
            description: "Clean, premium and modern interfaces designed to make your brand stand out,",
            angle: 60,
            radius:210, 
            color: "#C084FC"
        },
        {
            id:3, 
            icon: "🚀", 
            title: "Fast Delivery", 
            description: "Focused development that keeps your project moving without unnecessary delays.",
            angle: 120,
            radius:280, 
            color: "#88CE02"
        },
        {
            id:4, 
            icon: "💻", 
            title: "Business Growth", 
            description: "Web experiences designed to attract visitors, generate leads and grow your business.",
            angle: 180,
            radius:210, 
            color: "#3B82F6"
        },
        {
            id:5, 
            icon: "⚡", 
            title: "High Performance", 
            description: "Fast-loading and optimized websties built for a smooth user experiece.",
            angle: 240,
            radius:280, 
            color: "#F59E0B"
        },
        {
            id:6, 
            icon: "💛", 
            title: "24/7 Support", 
            description: "Support even after your project is completed. You're never left on your own.",
            angle: 300,
            radius:210, 
            color: "#EC4899"
        },
    ];

    const videoPlanets = [
        {
            id:1, 
            icon: "🎬", 
            title: "Editing", 
            description: "Professional video editing that turns raw footage into engaging, polished and story-driven content.",
            angle: 0, 
            radius:280, 
            color: "#ef4444"
        },
        {
            id:2, 
            icon: "🎨", 
            title: "Color", 
            description: "Cinematic color grading that gives your videos the right mood, tone and visual identity.",
            angle: 60,
            radius:210, 
            color: "#8b5cf6"
        },
        {
            id:3, 
            icon: "✨", 
            title: "Motion", 
            description: "Smooth motion graphics and animations that make your content more dynamic, engaging and memorable.",
            angle: 120,
            radius:280, 
            color: "#06b6d4"
        },
        {
            id:4, 
            icon: "🎵", 
            title: "Sound", 
            description: "Clean audio, sound design and music that make every scene feel more immersive and impactful.",
            angle: 180,
            radius:210, 
            color: "#22c55e"
        },
        {
            id:5, 
            icon: "📱", 
            title: "Reels", 
            description: "Short-form videos designed for Instagram, Youtube and social media to capture attention and boost engagement.",
            angle: 240,
            radius:280, 
            color: "#F59E0B"
        },
        {
            id:6, 
            icon: "💛",
            title: "24/7 Support", 
            description:"Support even after your project is completed. You're never left on your own.",
            angle: 300,
            radius:210, 
            color: "#EC4899"
        },
    ];

    const currentPlanets = mode === "web" ? planets: videoPlanets;
    console.log(mode);

    return(
        <div className="orbit-container">

            <div className="center-logo">
                <img src={logo} alt="Manan Creates" />
            </div>

            <div className="orbit-toggle">
                <button className={mode==="web" ? "active" : ""}
                onClick={()=>setMode("web")}
                >
                    Web
                </button>

                <button className={mode==="video" ? "active" : ""}
                onClick={()=>setMode("video")}
                >
                    Video
                </button>
            </div>

            <div className="orbit orbit-1"></div>
            <div className="orbit orbit-2"></div>
            <div className="orbit orbit-3"></div>

            <div className="orbit-system" ref={orbitRef}>

            {
                currentPlanets.map((planet)=>(
                    <div
                    key={planet.id}
                    className="orbit-item"
                    style={{
                        "--angle": `${planet.angle}deg`,
                        "--radius":`${planet.radius/6}cqw`,
                    }}
                    >
                        <div className="planet"

                        onClick={()=>setSelectedPlanet(planet)}

                        onMouseEnter={()=>{
                            orbitAnimation.current.pause();
                        }}

                        onMouseLeave={()=>{
                            orbitAnimation.current.resume();
                        }}
                        style={{
                            "--planet-color":planet.color,
                        }}>
                            <span>{planet.icon}</span>
                            <p>{planet.title}</p>
                        </div>
                    </div>
                ))
            }
            </div>

            {selectedPlanet && (
                <div className="planet-modal" onClick={()=>setSelectedPlanet(null)}>
                    <div className="planet-modal-content" onClick={(e)=>e.stopPropagation()}>
                        <button className="planet-modal-close" onClick={()=>setSelectedPlanet(null)}>
                            ×
                        </button>

                        <div className="planet-modal-icon">
                            {selectedPlanet.icon}
                        </div>

                        <h3>
                            {selectedPlanet.title}
                        </h3>

                        <p>
                            {selectedPlanet.description}
                        </p>

                        <div className="planet-modal-buttons">
                            <div>
                                <NavLink to="/features" className="modal-learn btn btn-primary rounded-pill px-4 py-2 shadow learn-btn">
                                Learn More
                                </NavLink>
                            </div>

                                <NavLink to="/contact" className="modal-talk btn btn-primary rounded-pill px-4 py-2 shadow learn-btn">
                                Let's Talk
                                </NavLink>
                        </div>
                    </div>
                </div>
            )}

            {/* <div className="planet react-planet">
                <span>✡️</span>
                <p>React</p>
            </div> */}
        </div>
    )
}

export default Orbit;