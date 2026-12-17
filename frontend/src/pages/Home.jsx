import { useRef } from "react";
import {useGSAP} from "@gsap/react"
import { useState } from "react";
import gsap from "gsap";
import Orbit from "../components/Orbit/Orbit";

import Journey from "../components/Journey/journey";
import Services from "../components/Services/Services";
import Projects from "../components/Projects/Projects";
import WhyChooseMe from "../components/WhyChooseMe/WhyChooseMe";
import CTA from "../components/CTA/CTA";
import DailyQuote from "../components/DailyQuote/DailyQuote";


import { NavLink } from "react-router-dom";
import ClientReviews from "../components/ClientReviews";

const Home = () => {
    
    const[mode,setMode]=useState("web");

    const heroRef = useRef();

    function shoot(star){
        const startX = gsap.utils.random(-200,window.innerWidth);
        const startY = gsap.utils.random(-150, window.innerHeight/2);
        const distance = gsap.utils.random(700,1200);
        const angle = gsap.utils.random(20,60);

        gsap.set(star,{
            x: startX,
            y: startY,
            rotation: angle,
            opacity: 0
        });

        gsap.timeline({
            delay: gsap.utils.random(8,15),
            onComplete: ()=>shoot(star)
        })

        .to(star,{
            opacity: 1,
            duration: .15
        })

        .to(star,{
            x: "+="+distance,
            y: "+="+distance*.6,
            duration: 1,
            ease: "power2.out"
        },"<")

        .to(star,{
            opacity: 0,
            duration: .25
        },"-=.25")
    }

    useGSAP(()=>{

        const hasVisited = sessionStorage.getItem("manan-visited");
        
        const delay = hasVisited ? 0 : 5.2;



        const tl = gsap.timeline({
            delay: delay
        });

        tl.from(".line1",{
            y:150,
            opacity:0,
            duration:1,
            ease:"power4.out"
        })

        .from(".line2",{
            y:150,
            opacity:0,
            duration:1
        },"-=0.6")
        
        .from(".line3",{
             y: 150,
             opacity: 0,
             duration: 1,
        },"-=0.6")

        .from(".hero-subtitle",{
            y: 150,
            opacity: 0,
            duration: 1
        })

        .from(".hero-buttons",{
            y: 40,
            opacity: 0,
            duration: 1
        })

        
    },[]);


    useGSAP(()=>{
        const stars = gsap.utils.toArray(".shooting-star");
        stars.forEach((star)=>{
            shoot(star);
        });

        sessionStorage.setItem("manan-visited", "true");
    },[]);




    // .from(".line3",{
    //     y: 150,
    //     opacity: 0,
    //     duration: 1,
    // },"-=0.6")

    return(
        <>
        {/* <p style={{color: "yellow"}}>
    CURRENT MODE: {mode}
</p> */}
        <section ref={heroRef} className="hero" id="hero">
            <h1 className="hero-title">
                <span className="line1">BUILD</span>
                <span className="line2">DIGITAL</span>
                <span className="line3">EXPERIENCES</span>
            </h1>

            <p className="hero-subtitle">
                {mode === "web"
                ? "Crafting premium websites, web apps and digital experiences."
                : "Creating cinematic videos, reels and ads that make your brand stand out."
                }
            </p>

            <div className="hero-buttons">
                    <NavLink className="button-navlinkuda btn-primary" to="/projects">
                    View Projects
                    </NavLink>

                    
                    <NavLink className="button-navlinkudat btn-secondary" to="/contact">
                    Let's Talk
                    </NavLink>
            </div>

            {/* <div className="stars"></div>
            <div className="shooting-star"></div> */}

            <Orbit mode={mode} setMode={setMode}/>

            <div className="stars"></div>

            <div className="shooting-stars">
                <div className="shooting-star"></div>
                <div className="shooting-star"></div>
                <div className="shooting-star"></div>
                <div className="shooting-star"></div>
            </div>
        </section>

        <Journey mode={mode} setMode={setMode}/>
        <Services mode={mode}/>
        <Projects mode={mode}/>
        <WhyChooseMe mode={mode}/>
        <CTA/>

        <DailyQuote/>
        <ClientReviews/>

        



    
        </>
    )
}

export default Home