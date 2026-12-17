import { useState, useEffect } from "react";
import "./Contact.css";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        service: '',
        budget: '',
        message: ''
    });
    
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    // Jab page load hoga, tab local storage se utha kar seedha formData me daal denge
    useEffect(() => {
        const savedEmail = localStorage.getItem('userEmail');
        const savedName = localStorage.getItem('userName');

        if (savedEmail || savedName) {
            setFormData(prevData => ({
                ...prevData,
                email: savedEmail ? savedEmail : prevData.email,
                name: savedName ? savedName : prevData.name
            }));
        }
    }, []); // <-- Ye brackets lagana zaroori tha

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMsg('');

        try {
            const response = await fetch('/Manan_Creates/submit_contact.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await response.json();

            if (data.status === 'success') {
                setSuccess(true);
            } else {
                setErrorMsg(data.message);
            }
        } catch (error) {
            setErrorMsg("Something Went Wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="contact-page">

            {/* ================= HERO ================= */}
            <div className="contact-hero">
                <p className="contact-tag">LET'S TALK</p>
                <h1>Have A Project <span>In Mind?</span></h1>
                <p className="contact-subtitle">
                    Tell me what you're looking to build, create or improve. Let's turn your idea into something meaningful.
                </p>
            </div>

            {/* ================= CONTACT CONTENT ================= */}
            <div className="contact-container">

                {/* ================= FORM ================= */}
                <div className="contact-form-box">
                    <p className="section-tag">START A PROJECT</p>
                    <h2>Tell Me About <span>Your Project</span></h2>

                    {success ? (
                        <div style={{ marginTop: '30px', padding: '20px', borderLeft: '4px solid #0dcaf0', background: 'rgba(13, 202, 240, 0.1)' }}>
                            <h3 style={{ color: '#0dcaf0', marginBottom: '10px' }}>Request Sent Successfully! 🚀</h3>
                            <p style={{ color: '#ccc', marginBottom: '20px' }}>
                                Thanks for reaching out, {formData.name}! I've received your project details and will get back to you within 24 hours.
                            </p>
                            <button 
                                onClick={() => { 
                                    setSuccess(false); 
                                    // Submit hone ke baad, agar banda logged in hai toh uska naam wapas wahi rakho, baaki clear kardo
                                    setFormData({ 
                                        name: localStorage.getItem('userName') || '', 
                                        email: localStorage.getItem('userEmail') || '', 
                                        service: '', budget: '', message: '' 
                                    }) 
                                }} 
                                className="contact-submit"
                            >
                                Send Another Request
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>

                            {/* NAME */}
                            <div className="form-group">
                                <label>Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    readOnly={!!localStorage.getItem('userName')}
                                    style={{ 
                                        opacity: localStorage.getItem('userName') ? 0.6 : 1, 
                                        cursor: localStorage.getItem('userName') ? 'not-allowed' : 'text' 
                                    }}
                                    required
                                />
                            </div>

                            {/* EMAIL */}
                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    readOnly={!!localStorage.getItem('userEmail')}
                                    style={{ 
                                        opacity: localStorage.getItem('userEmail') ? 0.6 : 1, 
                                        cursor: localStorage.getItem('userEmail') ? 'not-allowed' : 'text' 
                                    }}
                                    required
                                />
                            </div>

                            {/* SERVICE */}
                            <div className="form-group">
                                <label>What do you need?</label>
                                <select name="service" value={formData.service} onChange={handleChange} required>
                                    <option value="">Select a service</option>
                                    <option value="Web Development">Web Development</option>
                                    <option value="Video Editing">Video Editing</option>
                                    <option value="Web + Video">Web + Video</option>
                                    <option value="Not Sure">Not Sure</option>
                                </select>
                            </div>

                            {/* BUDGET */}
                            <div className="form-group">
                                <label>Project Budget</label>
                                <select name="budget" value={formData.budget} onChange={handleChange} required>
                                    <option value="">Select your budget</option>
                                    <option value="₹500 - ₹3000">₹500 - ₹3000</option>
                                    <option value="₹3,000 – ₹10,000">₹3,000 – ₹10,000</option>
                                    <option value="₹10,000 – ₹25,000">₹10,000 – ₹25,000</option>
                                    <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
                                    <option value="₹50,000+">₹50,000+</option>
                                    <option value="Not sure">I'm not sure</option>
                                </select>
                            </div>

                            {/* MESSAGE */}
                            <div className="form-group">
                                <label>Tell Me About Your Project</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="6"
                                    placeholder="Tell me about your business, project, requirements and what you'd like to achieve..."
                                    required
                                ></textarea>
                            </div>

                            {/* ERROR MESSAGE */}
                            {errorMsg && <p style={{ color: '#dc3545', marginBottom: '15px' }}>{errorMsg}</p>}

                            {/* SUBMIT */}
                            <button type="submit" className="contact-submit" disabled={loading}>
                                {loading ? "Sending Request... Please wait ⏳" : "Send Project Request →"}
                            </button>

                        </form>
                    )}
                </div>

                {/* ================= DIRECT CONTACT ================= */}
                <div className="contact-info">
                    <p className="section-tag">OR REACH OUT DIRECTLY</p>
                    <h2>Let's Start A <span>Conversation.</span></h2>
                    <p className="contact-info-text">
                        Have a quick question or prefer talking directly? You can reach me through any of these channels.
                    </p>

                    <a href="mailto:mananguupta@gmail.com" className="contact-method">
                        <span className="contact-method-icon">📧</span>
                        <div>
                            <small>Email</small>
                            <strong>mananguupta@gmail.com</strong>
                        </div>
                    </a>

                    <a href="https://wa.me/917876464096" target="_blank" rel="noreferrer" className="contact-method">
                        <span className="contact-method-icon">💬</span>
                        <div>
                            <small>WhatsApp</small>
                            <strong>Let's Chat</strong>
                        </div>
                    </a>

                    <a href="https://www.linkedin.com/in/mananguptadev/" className="contact-method">
                        <span className="contact-method-icon">💼</span>
                        <div>
                            <small>LinkedIn</small>
                            <strong>Connect With Me</strong>
                        </div>
                    </a>

                    <a href="https://github.com/Manan62004" className="contact-method">
                        <span className="contact-method-icon">💻</span>
                        <div>
                            <small>GitHub</small>
                            <strong>View My Work</strong>
                        </div>
                    </a>

                    <div className="contact-quick">
                        <h3>Prefer a quick conversation?</h3>
                        <p>Let's discuss your idea and figure out the right solution.</p>
                        <button onClick={() => window.open('https://wa.me/917876464096', '_blank')}>
                            Let's Talk →
                        </button>
                    </div>
                </div>
            </div>

            {/* ================= RESPONSE ================= */}
            <div className="contact-bottom">
                <span>⚡</span>
                <p>I usually respond within 24 hours.</p>
            </div>
        </section>
    );
};

export default Contact;