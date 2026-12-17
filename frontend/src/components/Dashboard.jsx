import { useState, useEffect } from "react";
import "./Dashboard.css";

const Dashboard = () => {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [inquiries, setInquiries] = useState([]);
  const[feedbackText,setFeedbackText]=useState({});
  const [payStatusMsg, setPayStatusMsg] = useState({ type: '', msg: '' });

  useEffect(() => {
    const email = localStorage.getItem('userEmail');
    const name = localStorage.getItem('userName');
    
    if (!email) {
      window.location.href = "/";
    } else {
      setUserEmail(email);
      setUserName(name);
      fetchMyInquiries(email);
      
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      document.body.appendChild(script);
    }
  }, []);

  const fetchMyInquiries = async (email) => {
    try {
      const response = await fetch('/Manan_Creates/get_inquiries.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (data.status === 'success') {
        setInquiries(data.data); 
      }
    } catch (error) {
      console.error("Error fetching inquiries:", error);
    }
  };

  const handlePayment = (inq) => {
    setPayStatusMsg({ type: '', msg: '' });

    const options = {
      key: "rzp_test_T5M7gDujuOxtoq", 
      amount: parseInt(inq.advance_amount) * 100, 
      currency: "INR",
      name: "Manan Creates",
      description: "Project Advance Payment",
      image: "https://yourwebsite.com/logo.png",
      handler: async function (response) {
        setPayStatusMsg({ type: 'success', msg: `Payment Successful! Amount: ₹${inq.advance_amount}. Payment ID: ${response.razorpay_payment_id}` });
        
        await fetch('/Manan_Creates/verify_payment.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: inq.id, payment_id: response.razorpay_payment_id })
        });
        
        fetchMyInquiries(userEmail); 
      },
      prefill: {
        name: userName,
        email: userEmail,
      },
      theme: {
        color: "#0dcaf0" 
      }
    };

    const rzp = new window.Razorpay(options);
    
    rzp.on('payment.failed', function (response){
        setPayStatusMsg({ type: 'error', msg: "Payment Failed or Cancelled. Please try again." });
    });

    rzp.open();
  };

  return (
    <div className="glass-container">
      
      <div className="glass-header">
        <h2>Welcome back, <span>{userName}</span></h2>
        <p style={{color: '#aaa', marginTop: '5px'}}>Track your projects and manage payments seamlessly.</p>
      </div>

      <div className="dashboard-grid">
        <h3 style={{ marginTop: '20px', marginBottom: '10px' }}>My Active Projects</h3>
        
        {payStatusMsg.msg && (
            <div style={{
                padding: '15px', 
                marginBottom: '20px',
                borderRadius: '8px',
                borderLeft: `5px solid ${payStatusMsg.type === 'success' ? '#28a745' : '#dc3545'}`,
                background: 'rgba(0, 0, 0, 0.4)',
                color: 'white'
            }}>
                {payStatusMsg.msg}
            </div>
        )}

        {inquiries.length === 0 ? (
          <p style={{color: '#aaa'}}>No requests sent yet.</p>
        ) : (
          inquiries.map((inq) => (
            <div key={inq.id} className="glass-card" style={{ marginBottom: '20px' }}>
              
              <div className="project-header">
                <div>
                  <h3 className="project-title">{inq.service}</h3>
                  <p className="project-desc">Requested on: {inq.created_at.split(' ')[0]}</p>
                </div>
                
                <span className={`status-badge ${inq.payment_status.includes('Advance Paid') || inq.payment_status.includes('Completed') ? 'completed' : 'in-progress'}`} style={{ borderColor: inq.payment_status.includes('Advance Paid') || inq.payment_status.includes('Completed') ? '#28a745' : '#0dcaf0', color: inq.payment_status.includes('Advance Paid') || inq.payment_status.includes('Completed') ? '#28a745' : '#0dcaf0' }}>
                  {inq.payment_status}
                </span>
              </div>

              {(inq.is_approved == 0 || (inq.is_approved == 1 && (!inq.total_amount || inq.payment_status === 'Not Sure'))) &&(
                 <div style={{ padding: '15px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', color: '#ccc', fontSize: '14px' }}>
                     Your request is under review.
                 </div>
              )}

              {inq.is_approved == 1 && inq.total_amount && inq.payment_status !== 'Not Sure' && (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', background: 'rgba(0, 0, 0, 0.3)', borderRadius: '8px', marginTop: '10px' }}>
                        <div>
                            <p style={{ fontSize: '13px', color: '#aaa', marginBottom: '5px' }}>Total Project Value</p>
                            <h4 style={{ fontSize: '18px', color: 'white', margin: 0 }}>₹{inq.total_amount}</h4>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '13px', color: '#f39c12', marginBottom: '5px' }}>Final Balance (70%)</p>
                            <h4 style={{ fontSize: '18px', color: '#ccc', margin: 0 }}>₹{inq.final_amount}</h4>
                        </div>
                    </div>

                    {!inq.payment_status.includes('Advance Paid') && !inq.payment_status.includes('Completed') && (
                        <div className="payment-section" style={{ background: 'linear-gradient(90deg, rgba(13,202,240,0.1) 0%, rgba(0,147,233,0.1) 100%)', border: '1px solid rgba(13,202,240,0.2)' }}>
                            <div className="pay-amounts">
                            <p style={{color: '#fff', fontSize: '14px', marginBottom: '4px'}}>Action Required:</p>
                            <strong style={{color: '#0dcaf0', fontSize: '20px'}}>Pay 30% Advance: ₹{inq.advance_amount}</strong>
                            </div>
                            
                            <button className="pay-btn" onClick={() => handlePayment(inq)}>
                                Pay Advance Now
                            </button>
                        </div>
                    )}

                    {(inq.payment_status.includes('Advance Paid') || inq.payment_status.includes('Completed')) && (
                        <div style={{ marginTop: '20px' }}>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#aaa', fontSize: '14px' }}>
                                <span>Development Progress</span>
                                <span style={{ color: '#0dcaf0', fontWeight: 'bold' }}>{inq.progress}%</span>
                            </div>
                            <div className="progress-container">
                                <div className="progress-fill" style={{ width: `${inq.progress}%` }}></div>
                            </div>

                            {/* STRICT CONDITION REMOVED: Sirf Progress 100% hone par dikhega */}
                            {inq.progress >= 100 && !inq.payment_status.includes('Completed') && (
                                <div className="sample-box">
                                    <h4 style={{ color: '#28a745', margin: '0 0 10px 0' }}>🎉 Your Project is Ready for Review!</h4>
                                    
                                    <a href={inq.sample_url || "#"} target="_blank" rel="noreferrer" style={{ color: '#0dcaf0', textDecoration: 'underline', fontSize: '15px' }}>
                                        Click here to view your sample/watermarked work
                                    </a>
                                    
                                    {/* NAYA FEEDBACK INPUT SECTION */}
                                    <div style={{ marginTop: '15px', marginBottom: '15px', background: 'rgba(0,0,0,0.2)', padding: '15px', borderRadius: '8px' }}>
                                        <p style={{ fontSize: '13px', color: '#aaa', margin: '0 0 8px 0' }}>Need changes or add-ons? Let Manan know before final payment:</p>
                                        <textarea
                                            placeholder="Type your feedback here..."
                                            onChange={(e) => setFeedbackText({...feedbackText, [inq.id]: e.target.value})}
                                            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #444', background: '#111', color: '#fff', minHeight: '60px' }}
                                        ></textarea>
                                        <button className="pay-btn" onClick={async () => {
                                            await fetch('/Manan_Creates/submit_feedback.php', {
                                                method: 'POST', headers: { 'Content-Type': 'application/json' },
                                                body: JSON.stringify({ id: inq.id, feedback: feedbackText[inq.id] })
                                            });
                                            alert('Feedback sent to Manan!');
                                        }} style={{ background: '#f39c12', color: '#000', marginTop: '10px', border: 'none' }}>
                                            Send Feedback
                                        </button>
                                    </div>
                                    
                                    <div style={{ marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px' }}>
                                        <p style={{color: '#fff', fontSize: '14px', marginBottom: '8px'}}>Satisfied? Pay the final balance to receive original files.</p>
                                        
                                        <button className="pay-btn" onClick={() => {
                                            const options = {
                                                key: "rzp_test_T5M7gDujuOxtoq", 
                                                amount: parseInt(inq.final_amount) * 100,
                                                currency: "INR",
                                                name: "Manan Creates",
                                                description: "Final 70% Payment",
                                                handler: async function (response) {
                                                    await fetch('/Manan_Creates/verify_final_payment.php', {
                                                        method: 'POST',
                                                        headers: { 'Content-Type': 'application/json' },
                                                        body: JSON.stringify({ id: inq.id })
                                                    });
                                                    fetchMyInquiries(userEmail); 
                                                },
                                                theme: { color: "#28a745" } 
                                            };
                                            new window.Razorpay(options).open();
                                        }} style={{background: '#28a745', borderColor: '#28a745', boxShadow: '0 0 10px rgba(40,167,69,0.3)'}}>
                                            Pay Final Balance: ₹{inq.final_amount}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {inq.payment_status.includes('Completed') && (
                                <div style={{ marginTop: '15px', padding: '15px', background: 'rgba(40,167,69,0.2)', borderRadius: '8px', borderLeft: '4px solid #28a745' }}>
                                    <h4 style={{ margin: 0, color: '#28a745' }}>Project Completed! 🚀</h4>
                                    <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#ccc' }}>Full payment received. Please check your email for the final unwatermarked files.</p>
                                </div>
                            )}
                        </div>
                    )}
                  </>
              )}

            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;