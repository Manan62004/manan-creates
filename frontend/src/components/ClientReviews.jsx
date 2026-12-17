import { useState, useEffect } from "react";

const ClientReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  const fetchReviews = async () => {
    try {
      const response = await fetch("/Manan_Creates/get_reviews.php");
      const data = await response.json();
      if (data.status === "success") {
        setReviews(data.data);
      }
    } catch (error) {
      console.error("Error fetching reviews", error);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !reviewText) return alert("Please fill all fields");

    try {
      const response = await fetch("/Manan_Creates/submit_review.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, rating, review: reviewText }),
      });
      const data = await response.json();
      
      if (data.status === "success") {
        alert("Thank you for your feedback!");
        setName("");
        setReviewText("");
        setRating(5);
        fetchReviews(); // Form submit hote hi list live update hogi
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "80px 20px", background: "#121212", color: "#fff", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* Header Section */}
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h2 style={{ fontSize: "36px", margin: "0 0 10px 0", color: "#fff" }}>Client <span style={{ color: "#0dcaf0" }}>Experiences</span></h2>
          <p style={{ color: "#aaa", fontSize: "16px" }}>Real feedback from clients who worked with Manan Creates.</p>
        </div>

        {/* Reviews Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px", marginBottom: "60px" }}>
          {reviews.length === 0 ? (
            <p style={{ color: "#888", textAlign: "center", gridColumn: "1 / -1" }}>No reviews yet. Be the first to share your experience!</p>
          ) : (
            reviews.map((rev) => (
              <div key={rev.id} style={{ background: "rgba(255, 255, 255, 0.03)", padding: "25px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)", backdropFilter: "blur(10px)" }}>
                <div style={{ color: "#f39c12", fontSize: "18px", marginBottom: "10px" }}>
                  {"★".repeat(rev.rating)}{"☆".repeat(5 - rev.rating)}
                </div>
                <p style={{ fontSize: "15px", color: "#ddd", fontStyle: "italic", lineHeight: "1.6" }}>"{rev.review_text}"</p>
                <h4 style={{ marginTop: "15px", marginBottom: "0", color: "#0dcaf0", fontSize: "16px" }}>— {rev.client_name}</h4>
              </div>
            ))
          )}
        </div>

        {/* Premium Submit Form */}
        <div style={{ maxWidth: "600px", margin: "0 auto", background: "rgba(0, 0, 0, 0.5)", padding: "40px", borderRadius: "16px", border: "1px solid rgba(13, 202, 240, 0.2)", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
          <h3 style={{ textAlign: "center", marginBottom: "25px", color: "#fff" }}>Share Your Experience</h3>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            
            <input 
              type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required
              style={{ width: "100%", padding: "12px 15px", background: "#1a1a1a", border: "1px solid #333", borderRadius: "8px", color: "#fff", outline: "none" }}
            />
            
            <div style={{ display: "flex", alignItems: "center", gap: "10px", background: "#1a1a1a", padding: "12px 15px", borderRadius: "8px", border: "1px solid #333" }}>
              <span style={{ color: "#aaa" }}>Rating:</span>
              <select value={rating} onChange={(e) => setRating(e.target.value)} style={{ background: "transparent", color: "#f39c12", border: "none", outline: "none", fontSize: "16px", fontWeight: "bold", cursor: "pointer" }}>
                <option value="5">★★★★★ (5/5)</option>
                <option value="4">★★★★☆ (4/5)</option>
                <option value="3">★★★☆☆ (3/5)</option>
                <option value="2">★★☆☆☆ (2/5)</option>
                <option value="1">★☆☆☆☆ (1/5)</option>
              </select>
            </div>

            <textarea 
              placeholder="How was your project experience?" value={reviewText} onChange={(e) => setReviewText(e.target.value)} required rows="4"
              style={{ width: "100%", padding: "12px 15px", background: "#1a1a1a", border: "1px solid #333", borderRadius: "8px", color: "#fff", outline: "none", resize: "none" }}
            ></textarea>

            <button type="submit" style={{ width: "100%", padding: "14px", background: "linear-gradient(90deg, #0dcaf0, #007bff)", color: "#fff", border: "none", borderRadius: "8px", fontSize: "16px", fontWeight: "bold", cursor: "pointer", marginTop: "10px" }}>
              Submit Feedback
            </button>
            
          </form>
        </div>

      </div>
    </div>
  );
};

export default ClientReviews;