import "./Journey.css"

const Journey = ({mode,setMode}) => {

    return(
        <>
        <section className="journey">
            <h2 className="journey-title">
                What you are looking for?
            </h2>

            <div className="journey-cards">
                <div className={`journey-card web-card ${mode === "web" ? "active" : ""}`} 
                onClick={()=>setMode("web")}
                >
                    <div className="icon">🌐</div>

                    <h3>Web Development</h3>

                    <ul>
                        <li>Modern Websites</li>
                        <li>Web Applications</li>
                        <li>Premium UI/UX</li>
                    </ul>
                </div>

                <div className={`journey-card video-card ${mode==="video" ? "active" : ""}`}
                onClick={()=>setMode("video")}
                >
                    <div className="icon">🎬</div>
                    <h3>Video Editing</h3>

                    <ul>
                        <li>Reels</li>
                        <li>Ads</li>
                        <li>Cinematic Videos</li>
                    </ul>
                </div>
            </div>
        </section>
        </>
        
    )
}

export default Journey