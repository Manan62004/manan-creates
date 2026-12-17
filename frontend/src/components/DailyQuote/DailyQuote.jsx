import "./DailyQuote.css";

const quotes = [
    "Great work doesn't just solve a problem - It changes how people experience.",

    "Good design gets attention. Great design keeps it.",

    "Ideas become powerful when you start building them.",

    "Don't just follow trends. Create your own direction.",

    "A simple idea can become something remarkable when you execute it.",

    "Build with purpose. Design with intention.",

    "Every great project starts with a simple idea.",

    "Your work should speak before you do.",

    "Creatitivity is seeing possibilities where others see limitations.",

    "Keep learing. Keep building. Keep improving",
];

const DailyQuote = () => {
    const today = new Date();

    /* =========================
       GET DAY OF YEAR
    ========================= */

    const startOfYear = 
    new Date(today.getFullYear(), 0, 0);

    const diff = 
    today - startOfYear;

    const oneDay = 1000 * 60 * 60 *24;

    const dayOfYear = 
    Math.floor(diff/oneDay);

    /* =========================
       SELECT QUOTE
    ========================= */

    const quote = 
    quotes[dayOfYear % quotes.length]

    /* =========================
       FORMAT DATE
    ========================= */

    const formatDate = 
    today.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    }).toUpperCase();

    return(
        <section className="daily-quote">
            <div className="daily-quote-header">
                <p>
                    TODAY'S THOUGHT
                </p>
            </div>

            <div className="daily-quote-content">
                <span className="quote-mark">
                    “
                </span>

                <h2>
                    {quote}
                </h2>

                <span className="quote-mark quote-end">
                    ”
                </span>
            </div>

            <div className="daily-quote-footer">
                <span>
                    {formatDate}
                </span>

                <span>
                    MANAN CREATES
                </span>
            </div>
        </section>
    )


    
}

export default DailyQuote;