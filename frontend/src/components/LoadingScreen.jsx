import logoVideo from "../assets/videos/menucreates.mp4";
import gsap from "gsap";
import { useRef } from "react";
import logo from "../assets/images/logo.png";

const LoadingScreen = ({ onFinish }) => {

    const videoRef = useRef(null);
    const logoRef = useRef(null);



    const handleVideoEnd = () => {

        const introLogo = logoRef.current;
        const navbarLogo = document.querySelector("#navbarLogo");

        if (!introLogo || !navbarLogo) {
            onFinish();
            return;
        }


        /* =================================
           GET ACTUAL POSITIONS
        ================================= */

        const introRect = introLogo.getBoundingClientRect();
        const navbarRect = navbarLogo.getBoundingClientRect();


        /* =================================
           CALCULATE TARGET CENTER
        ================================= */

        const introCenterX =
            introRect.left + introRect.width / 2;

        const introCenterY =
            introRect.top + introRect.height / 2;


        const navbarCenterX =
            navbarRect.left + navbarRect.width / 2;

        const navbarCenterY =
            navbarRect.top + navbarRect.height / 2;


        /* =================================
           CALCULATE MOVEMENT
        ================================= */

        const moveX =
            navbarCenterX - introCenterX;

        const moveY =
            navbarCenterY - introCenterY;


        /* =================================
           CALCULATE SCALE
        ================================= */

        const scale =
            navbarRect.width / introRect.width;


        const tl = gsap.timeline();


        /* VIDEO OUT */

        tl.to(videoRef.current, {
            opacity: 0,
            duration: 0.15
        })


        /* INTRO LOGO APPEARS */

        .to(introLogo, {
            opacity: 1,
            duration: 0.15
        }, "<")


        /* =================================
           LOGO → NAVBAR LOGO
        ================================= */

        .to(introLogo, {

            x: moveX,
            y: moveY,

            scale: scale,

            duration: 1.2,

            ease: "power4.inOut"

        })


        /* NAVBAR LOGO */

        .to("#navbarLogo", {
            opacity: 1,
            duration: 0.2
        }, "-=0.2")


        /* NAVBAR */

        .to(".navbar", {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out"
        })


        /* BRAND */

        .to(".brand-name", {
            opacity: 1,
            x: 0,
            duration: 0.4
        }, "-=0.3")


        /* NAV LINKS */

        .to(".nav-links li", {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.4,
            ease: "power2.out"
        }, "-=0.2")


        /* HIRE BUTTON */

        .to(".hire-btn", {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            ease: "back.out(1.8)"
        })


        /* LOADING SCREEN OUT */

        .to(".loading-screen", {
            opacity: 0,
            duration: 0.5,

            onComplete: () => {
                onFinish();
            }
        });

    };


    return (

        <div className="loading-screen">

            <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                // onLoadedMetadata={handleLoadedMetaData}
                onEnded={handleVideoEnd}
                className="loading-video"
            >

                <source
                    src={logoVideo}
                    type="video/mp4"
                />

            </video>


            <img
                ref={logoRef}
                src={logo}
                className="intro-logo"
                id="introLogo"
                alt="logo"
            />

        </div>

    );

};

export default LoadingScreen;