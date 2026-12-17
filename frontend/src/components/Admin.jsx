import { useState, useEffect } from "react";

const Admin = () => {
  const [requests, setRequests] = useState([]);
  const [fixedPrice, setFixedPrice] = useState({});
  const [projectUpdates, setProjectUpdates] = useState({});
  
  const [loadingId, setLoadingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null); // Progress update loading state

  const fetchRequests = async () => {
    const currentEmail = localStorage.getItem('userEmail');
    try {
      const response = await fetch('/Manan_Creates/get_all_requests.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ admin_email: currentEmail })
      });
      const data = await response.json();
      if(data.status === 'success'){
          setRequests(data.data || []);
      } else {
          console.error(data.message);
      }
    } catch (error) {
      console.error("Error fetching requests", error);
    }
  };

  useEffect(() => {
    const currentEmail = localStorage.getItem('userEmail');
    const myAdminEmail = "manangupta796@gmail.com"; 

    if (currentEmail !== myAdminEmail) {
      alert("Access Denied! You are not authorized to view this page.");
      window.location.href = "/"; 
    } else {
      fetchRequests();
      const interval = setInterval(() => {
          fetchRequests();
      }, 10000);
      return () => clearInterval(interval);
    }
  }, []);

  const handleApprove = async (id) => {
    const price = fixedPrice[id];
    if(!price) { alert("Please enter a final price first!"); return; }

    setLoadingId(id);

    try {
      const response = await fetch('/Manan_Creates/approve_request.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: id, total_amount: Number(price) }) 
      });
      const data = await response.json();
      
      if(data.status === 'success') {
        alert("Project Approved! Premium Email sent to Client.");
        fetchRequests(); 
      } else {
          alert("Error: " + data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to connect to server.");
    } finally {
      setLoadingId(null);
    }
  };

  const handleUpdateProgress = async (id) => {
    const currentReq = requests.find(r => r.id === id);
    const progress = projectUpdates[id]?.progress !== undefined ? projectUpdates[id].progress : (currentReq.progress || 0);
    const sample_url = projectUpdates[id]?.sample_url !== undefined ? projectUpdates[id].sample_url : (currentReq.sample_url || '');

    setUpdatingId(id); // Loading start

    try {
      const response = await fetch('/Manan_Creates/update_progress.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, progress, sample_url })
      });
      const data = await response.json();
      if(data.status === 'success') {
        alert("Client Dashboard Updated & Email Sent!");
        fetchRequests();
      } else {
        alert("Error: " + (data.message || "Update failed"));
      }
    } catch (error) { 
      console.error(error); 
      alert("Failed to connect to server.");
    } finally {
      setUpdatingId(null); // Loading stop
    }
  };

  return (
    <div style={{ padding: '40px', background: '#111', minHeight: '100vh', color: 'white', marginTop: '15%' }}>
      <h2>Manan's Admin Panel</h2>
      <p style={{color: '#aaa'}}>Manage client inquiries and set milestones.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '30px' }}>
        {requests.length === 0 ? <p>No client requests found.</p> : null}
        
        {requests.map(req => {
          const currentStatus = req.payment_status || ''; 
          
          return (
          <div key={req.id} style={{ background: '#222', padding: '20px', borderRadius: '8px', borderLeft: req.is_approved == 1 ? '4px solid #28a745' : '4px solid #f39c12' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h3>{req.name} <span style={{fontSize: '14px', color: '#888'}}>({req.email})</span></h3>
                <span style={{ color: req.is_approved == 1 ? '#28a745' : '#f39c12', fontWeight: 'bold' }}>
                    {currentStatus}
                </span>
            </div>
            
            <p style={{marginTop: '10px'}}><strong>Service:</strong> {req.service}</p>
            <p><strong>Client's Budget:</strong> {req.budget}</p>
            <p><strong>Message:</strong> {req.message}</p>
            
            {req.feedback && req.feedback.trim() !== '' && (
                <div style={{ marginTop: '12px', background: 'rgba(243, 156, 18, 0.1)', padding: '12px', borderLeft: '4px solid #f39c12', borderRadius: '4px' }}>
                    <strong style={{ color: '#f39c12' }}>Client's Latest Feedback:</strong>
                    <p style={{ margin: '5px 0 0 0', fontStyle: 'italic', color: '#eee' }}>"{req.feedback}"</p>
                </div>
            )}
            
            {req.is_approved == 0 && (
                <div style={{ marginTop: '20px', display: 'flex', gap: '10px', alignItems: 'center', background: '#333', padding: '15px', borderRadius: '6px' }}>
                <input 
                    type="number" 
                    placeholder="Set Final Price (e.g. 15000)" 
                    onChange={(e) => setFixedPrice({...fixedPrice, [req.id]: e.target.value})}
                    style={{ padding: '10px', borderRadius: '4px', border: '1px solid #555', background: '#111', color: 'white', width: '250px' }}
                />
                
                <button 
                    onClick={() => handleApprove(req.id)}
                    disabled={loadingId === req.id}
                    style={{ 
                        padding: '10px 20px', 
                        background: loadingId === req.id ? '#888' : '#0dcaf0', 
                        color: 'black', 
                        border: 'none', 
                        borderRadius: '4px', 
                        cursor: loadingId === req.id ? 'not-allowed' : 'pointer', 
                        fontWeight: 'bold',
                        transition: '0.3s'
                    }}
                >
                    {loadingId === req.id ? 'Sending Email ⏳...' : 'Approve & Generate 30% Advance link'}
                </button>
                </div>
            )}

            {req.is_approved == 1 && (
                <div style={{ marginTop: '15px', background: '#111', padding: '15px', borderRadius: '6px' }}>
                    <p style={{fontSize: '14px'}}>Total Final Amount: <strong>₹{req.total_amount}</strong></p>
                    <p style={{color: '#f39c12', fontSize: '14px'}}>Advance (30%): <strong>₹{req.advance_amount}</strong></p>
                    <p style={{color: '#28a745', fontSize: '14px'}}>Final Balance (70%): <strong>₹{req.final_amount}</strong></p>

                    {currentStatus==='Completed & Delivered' && (
                      <div style={{background: 'rgba(40,167,69,0.2)',border:'1px solid #28a745',padding:'10px 20px',borderRadius:'8px',textAlign:'center'}}>
                        <strong style={{color:'#28a745',fontSize:'18px'}}>PAID IN FULL 🚀</strong>
                        <p style={{fontSize:'12px',color:'#ccc',margin:'5px 0 0 0'}}>Client Received final files</p>
                      </div>
                    )}
                    
                    {(currentStatus.includes('Advance Paid') || currentStatus.includes('Completed')) && (
                        <div style={{ marginTop: '20px', borderTop: '1px solid #333', paddingTop: '15px' }}>
                            <h4>Update Development Progress</h4>
                            <input 
                                type="range" min="0" max="100" 
                                defaultValue={req.progress || 0}
                                onChange={(e) => setProjectUpdates({...projectUpdates, [req.id]: {...projectUpdates[req.id], progress: e.target.value}})}
                                style={{ width: '100%', cursor: 'pointer', marginTop: '10px' }}
                            />
                            <p>Current Progress: <span style={{color: '#0dcaf0', fontWeight: 'bold'}}>{projectUpdates[req.id]?.progress || req.progress || 0}%</span></p>

                            {(projectUpdates[req.id]?.progress || req.progress) >= 100 && !currentStatus.includes('Completed') && (
                                <input 
                                    type="text" placeholder="Paste Sample Link (Google Drive, Netlify, etc.)"
                                    defaultValue={req.sample_url || ''}
                                    onChange={(e) => setProjectUpdates({...projectUpdates, [req.id]: {...projectUpdates[req.id], sample_url: e.target.value}})}
                                    style={{ width: '100%', padding: '10px', marginTop: '10px', background: '#222', color: '#fff', border: '1px solid #444', borderRadius: '4px' }}
                                />
                            )}

                            {!currentStatus.includes('Completed') && (
                                <button 
                                    onClick={() => handleUpdateProgress(req.id)}
                                    disabled={updatingId === req.id}
                                    style={{ 
                                        marginTop: '15px', 
                                        padding: '8px 16px', 
                                        background: updatingId === req.id ? '#888' : '#f39c12', 
                                        color: '#000', 
                                        border: 'none', 
                                        borderRadius: '4px', 
                                        cursor: updatingId === req.id ? 'not-allowed' : 'pointer', 
                                        fontWeight: 'bold',
                                        transition: '0.3s'
                                    }}>
                                    {updatingId === req.id ? 'Updating & Sending Email ⏳...' : 'Push Update to Client Dashboard'}
                                </button>
                            )}
                        </div>
                    )}
                </div>
            )}
            
          </div>
        )})}
      </div>
    </div>
  );
};

export default Admin;