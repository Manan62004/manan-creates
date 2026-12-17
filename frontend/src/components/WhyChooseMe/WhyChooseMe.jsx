import "./WhyChooseMe.css"

const reasons = [
    {
        id: 1,
        icon: "💬",
        title: "Clear Communication",
        desc: "You'll always know the project status."
    },

    {
        id: 2,
        icon: "⏰",
        title: "On-Time Delivery",
        desc: "No unnecessary delays."
    },

    {
        id: 3,
        icon: "🎯",
        title: "Business-Focused",
        desc: "Websites designed to generate leads and customers."
    },

    {
        id: 4,
        icon: "💛",
        title: "Long-Term Partnership",
        desc: "Available even after project completion."
    },
];


const WhyChooseMe = () => {
    return(
        <section className="why">
            <div className="why-header">
                <p className="why-tag">
                    WHY CHOOSE MANAN CREATES
                </p>

                <h2>
                    Why Clients
                    <span>Love Working With MANAN CREATES</span>
                </h2>

                <p className="why-subtitle">
                    Building premium deigital experineces with performance, creativity and long-term support.
                </p>
            </div>

            <div className="why-grid">
                {reasons.map((item) => (
                    <div className="why-card" key={item.id}>
                        <div className="why-icon">
                            {item.icon}
                        </div>

                        <h4>{item.title}</h4>

                        <p>{item.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default WhyChooseMe;