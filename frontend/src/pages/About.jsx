import "./About.css";
import { useEffect } from "react";

import Profile from "./../assets/images/profile.jpg"
import { useNavigate } from "react-router-dom";

const About = () => {

    const navigate = useNavigate();
    useEffect(() => {
        const hash = window.location.hash;

        if(!hash) return;

        setTimeout(() => {
            const element = document.querySelector(hash);

            if(element){
                element.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                })
            }
        },100);
    },[])
    return (
        <section className="about-page">

            {/* ================= HERO ================= */}

            <div className="about-hero">

                <p className="about-tag">
                    ABOUT MANAN CREATES
                </p>

                <h1>
                    More Than Just A Service.
                    <span>A Creative Partner.</span>
                </h1>

                <p className="about-subtitle">
                    Helping businesses build a stronger digital
                    presence through modern websites and
                    engaging video content.
                </p>

            </div>


            {/* ================= ABOUT MANAN CREATES ================= */}

            <div className="about-intro">

                <p className="section-tag">
                    WHO IS MANAN CREATES?
                </p>

                <h2>
                    Building Digital Experiences
                    <span>That Mean Something.</span>
                </h2>

                <p>
                    Manan Creates is a creative digital service brand
                    focused on helping businesses build a stronger
                    presence online.
                </p>

                <p>
                    From modern websites and web applications to
                    engaging videos, reels and promotional content,
                    the goal is simple — create digital experiences
                    that look great, work smoothly and support
                    real business goals.
                </p>

            </div>


            {/* ================= PERSON ================= */}

            <div className="about-person">

                <div className="about-person-image">

                    {/* Later your image */}

                    <div className="image-placeholder">
                        <img src={Profile} alt="Profile photo" />
                    </div>

                </div>


                <div className="about-person-content" id="about-person">

                    <p className="section-tag">
                        THE PERSON BEHIND IT
                    </p>

                    <h2>
                        I'm <span>Manan.</span>
                    </h2>

                    <p>
                        I create modern websites and engaging video
                        content for businesses that want to stand out
                        in the digital world.
                    </p>

                    <p>
                        I believe good digital work isn't just about
                        making something look impressive. It should
                        make things easier for your customers and
                        help your business communicate better.
                    </p>

                </div>

            </div>


            <div className="my-journey" id="my-journey">
                <div className="journey-header">
                    <p className="section-tag">
                        MY JOURNEY
                    </p>

                    <h2>
                        From Trying Things
                        <span>To Building Things</span>
                    </h2>
                </div>

                <div className="journey-timeline">
                    <div className="journey-item">
                        <span className="journey-number">
                            01
                        </span>

                        <div>
                            <h3>
                                Business Background
                            </h3>

                            <p>
                                I started with a BBA, which gave me an early 
                                understanding of how businesses work,
                                communicate and grow.
                            </p>
                        </div>
                    </div>

                    <div className="journey-item">
                        <span className="journey-number">
                            02
                        </span>

                        <div>
                            <h3>Discovering Creativity</h3>

                            <p>
                                Along the way, I found myself drawn toward
                                creative work and started exploring video
                                editing, storytelling and visual content.
                            </p>
                        </div>
                    </div>

                    <div className="journey-item">
                        <span className="journey-number">
                            03
                        </span>

                        <div>
                            <h3>
                                From Editing to Development
                            </h3>

                            <p>
                                Video editing introduced me to the digital
                                world, but I wanted to understand what happens
                                beyond the content - how websites and digital
                                experiences are actually built.
                            </p>
                        </div>
                    </div>

                    <div className="journey-item">
                        <span className="journey-number">
                            04
                        </span>

                        <div>
                            <h3>
                                Building MANAN CREATES
                            </h3>

                            <p>
                                That curosity led me into web development. 
                                Today, I'm bringing creativity and technology
                                together to build websites and digital
                                experiences for business
                            </p>
                        </div>
                    </div>
                </div>

                <div className="journey-ending">
                    <p>
                        I'm still learning.
                        <span>Still building.</span>
                        Still improving.
                    </p>
                </div>
            </div>



            {/* ================= SKILLS ================= */}

<section className="skills" id="skills">

    <div className="skills-header">

        <p className="section-tag">
            SKILLS & EXPERTISE
        </p>

        <h2>
            Tools I Use
            <span>To Bring Ideas To Life</span>
        </h2>

        <p className="skills-subtitle">
            A combination of development, creative and technical
            skills I use to build digital experiences.
        </p>

    </div>


    <div className="skills-grid">

        {/* ================= WEB DEVELOPMENT ================= */}

        <div className="skill-category">

            <div className="skill-category-header">

                <div className="skill-category-icon">
                    🧑‍💻
                </div>

                <h3>
                    Web Development
                </h3>

            </div>


            <div className="skill-list">

                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>React</span>
                <span>Bootstrap</span>
                {/* <span>GSAP</span> */}
                <span>Responsive Design</span>

            </div>

        </div>


        {/* ================= VIDEO & CREATIVE ================= */}

        <div className="skill-category">

            <div className="skill-category-header">

                <div className="skill-category-icon">
                    🎬
                </div>

                <h3>
                    Video & Creative
                </h3>

            </div>


            <div className="skill-list">

                <span>Video Editing</span>
                <span>Color Grading</span>
                <span>Motion Graphics</span>
                <span>Sound Design</span>
                <span>Reels & Shorts</span>

            </div>

        </div>


        {/* ================= TOOLS ================= */}

        <div className="skill-category">

            <div className="skill-category-header">

                <div className="skill-category-icon">
                    🛠️
                </div>

                <h3>
                    Tools & Workflow
                </h3>

            </div>


            <div className="skill-list">

                <span>VS Code</span>
                <span>Git</span>
                <span>GitHub</span>
                <span>DaVinci Resolve</span>

            </div>

        </div>

    </div>

</section>


            {/* ================= BELIEF ================= */}

            <div className="about-belief">

                <p className="section-tag">
                    WHAT I BELIEVE
                </p>

                <h2>
                    Good Design Should
                    <span>Do More Than Look Good.</span>
                </h2>

                <p>
                    A beautiful website is great.
                    A beautiful website that helps a business
                    get customers is better.
                </p>

            </div>


            {/* ================= SERVICES ================= */}

            <div className="about-services">

                <p className="section-tag">
                    WHAT I DO
                </p>

                <div className="about-services-grid">

                    <div className="about-service">
                        <span>🌐</span>
                        <h3>Web Development</h3>
                        <p>
                            Modern websites and web applications
                            built around your business.
                        </p>
                    </div>


                    <div className="about-service">
                        <span>🎬</span>
                        <h3>Video Editing</h3>
                        <p>
                            Engaging videos, reels and promotional
                            content for your brand.
                        </p>
                    </div>


                    <div className="about-service">
                        <span>⚡</span>
                        <h3>Performance</h3>
                        <p>
                            Fast, responsive and smooth digital
                            experiences.
                        </p>
                    </div>


                    <div className="about-service">
                        <span>🎯</span>
                        <h3>Business-Focused</h3>
                        <p>
                            Creative work designed around real
                            business goals.
                        </p>
                    </div>

                </div>

            </div>


            {/* ================= PROCESS ================= */}

            <div className="about-process" id="about-process">

                <div className="process-header">

                    <p className="section-tag">
                        MY APPROACH
                    </p>

                    <h2>
                        From Idea
                        <span>To Execution.</span>
                    </h2>

                </div>


                <div className="process-grid">

                    <div>
                        <span>01</span>
                        <h3>Understand</h3>
                        <p>
                            Understand your business, audience
                            and goals.
                        </p>
                    </div>

                    <div>
                        <span>02</span>
                        <h3>Plan</h3>
                        <p>
                            Create a clear direction before
                            development or editing begins.
                        </p>
                    </div>

                    <div>
                        <span>03</span>
                        <h3>Create</h3>
                        <p>
                            Turn the idea into a polished
                            digital experience.
                        </p>
                    </div>

                    <div>
                        <span>04</span>
                        <h3>Refine</h3>
                        <p>
                            Improve details, performance and
                            overall experience.
                        </p>
                    </div>

                    <div>
                        <span>05</span>
                        <h3>Deliver</h3>
                        <p>
                            Deliver the final work and remain
                            available for support.
                        </p>
                    </div>

                </div>

            </div>


            {/* ================= CTA ================= */}

            <div className="about-cta">

                <p className="section-tag">
                    LET'S BUILD SOMETHING
                </p>

                <h2>
                    Have An Idea?
                    <span>Let's Bring It To Life.</span>
                </h2>

                <p>
                    Whether you need a website or creative video
                    content, let's talk about what you're trying
                    to achieve.
                </p>

                <button onClick={() => navigate("/contact")}>
                    Let's Talk →
                </button>

            </div>

        </section>
    );
};

export default About;