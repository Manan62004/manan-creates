import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const Auth = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  
  // Signup OTP States
  const [signupOtpSent, setSignupOtpSent] = useState(false);
  const [signupOtp, setSignupOtp] = useState('');

  // Backend States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  
  // Forgot Password States
  const [isForgotPass, setIsForgotPass] = useState(false);
  const [otpSent, setOtpSent] = useState(false); 
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // 1. Register / Login Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLogin) {
      if (password !== confirmPassword) {
        setMessage("Passwords do not match");
        return;
      }

      // Agar signup OTP abhi nahi bheja hai
      if(!signupOtpSent){
        setMessage("Sending OTP for verification...");
        try{
          const response = await fetch('/Manan_Creates/send_signup_otp.php',{
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({email})
          });
          const data = await response.json();
          setMessage(data.message);
          if(data.status === 'success'){
            setSignupOtpSent(true);
          }
        }catch(error){
          setMessage('Something went wrong. Please try again.');
        }
      }
      // Agar OTP bhej diya hai aur ab verify karke account banana hai
      else{
        setMessage("Creating account...");
        try{
          const response = await fetch('/Manan_Creates/signup.php',{
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({name, email, password, otp: signupOtp})
          });
          const data = await response.json();
          if(data.status === 'success'){
            setMessage('Signup Successful!');
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', data.name);
            window.location.href = "/";
          }else{
            setMessage(data.message);
          }
        }catch(error){
          setMessage('Something Went Wrong');
        }
      }
    } else {
      // LOGIN LOGIC
      try {
        const response = await fetch('/Manan_Creates/login.php', {
          method: "POST",
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        if (data.status === 'success') {
          setMessage('Login successful!');
          localStorage.setItem('authToken', data.token);
          localStorage.setItem('userEmail', email);
          localStorage.setItem('userName', data.name);
          window.location.href = '/';
        } else {
          setMessage(data.message);
        }
      } catch (error) {
        setMessage('Something went wrong. Please try again');
      }
    }
  };

  // 2. Forgot Password - OTP Bhejna
  const handleSendOTP = async (e) => {
    e.preventDefault();
    setMessage("Sending OTP to your email..."); 
    try {
      const response = await fetch('/Manan_Creates/forgot_password.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      setMessage(data.message); 
      if(data.status === 'success') {
          setOtpSent(true);
      }
    } catch (error) {
      setMessage('Something went wrong. Please try again.');
    }
  };

  // 3. Forgot Password - Reset
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage("Verifying OTP..."); 
    try {
      const response = await fetch('/Manan_Creates/reset_password.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, new_password: newPassword })
      });
      const data = await response.json();
      setMessage(data.message); 
      if(data.status === 'success') {
          setTimeout(() => {
              setIsForgotPass(false);
              setOtpSent(false);
              setOtp('');
              setNewPassword('');
              setMessage('');
          }, 2000); 
      }
    } catch (error) {
      setMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">

        <div className="auth-brand">
          <h1>MANAN CREATES</h1>
          <p>{isForgotPass ? "Reset Password" : (isLogin ? "Welcome back" : "Create your account")}</p>
        </div>

        {!isForgotPass && (
          <div className="auth-toggle">
            <button className={isLogin ? "active" : ""} onClick={() => { setIsLogin(true); setMessage(''); }}>Login</button>
            <button className={!isLogin ? "active" : ""} onClick={() => { setIsLogin(false); setMessage(''); }}>Register</button>
          </div>
        )}

        {isForgotPass ? (
          /* ----- FORGOT PASSWORD FORMS ----- */
          <>
            {!otpSent ? (
                <form className="auth-form" onSubmit={handleSendOTP}>
                    <div className="form-group">
                    <label>Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your registered email" required />
                    </div>
                    <button type="submit" className="auth-submit">Send OTP</button>
                </form>
            ) : (
                <form className="auth-form" onSubmit={handleResetPassword}>
                    <div className="form-group">
                    <label>Enter OTP</label>
                    <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="Enter 6-digit OTP" required />
                    </div>
                    <div className="form-group">
                    <label>New Password</label>
                    <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password" required />
                    </div>
                    <button type="submit" className="auth-submit">Verify & Reset</button>
                </form>
            )}

            <p style={{ marginTop: '15px', textAlign: 'center', cursor: 'pointer', color: '#aaa', fontSize: '14px' }} onClick={() => { setIsForgotPass(false); setOtpSent(false); setMessage(''); }}>
              Back to Login
            </p>
            {message && <p style={{ color: 'teal', textAlign: 'center', marginTop: '10px' }}>{message}</p>}
          </>

        ) : (

          /* ----- LOGIN / SIGNUP FORM ----- */
          <form className="auth-form" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required={!isLogin} />
              </div>
            )}
            
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            
            {!isLogin && (
              <div className="form-group">
                <label>Confirm Password</label>
                <input type="password" placeholder="Confirm your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required={!isLogin} />
              </div>
            )}

            {/* YAHAN NAYA OTP WALA INPUT BOX ADD KIYA HAI */}
            {!isLogin && signupOtpSent && (
              <div className="form-group">
                <label>Verification OTP</label>
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP from email"
                  value={signupOtp}
                  onChange={(e) => setSignupOtp(e.target.value)}
                  required
                />
              </div>
            )}

            {isLogin && (
              <p style={{ textAlign: 'right', cursor: 'pointer', fontSize: '12px', color: '#aaa', marginTop: '-10px', marginBottom: '15px' }} onClick={() => { setIsForgotPass(true); setMessage(''); }}>
                Forgot Password?
              </p>
            )}
            
            {/* BUTTON BHI CONDITIONALLY UPDATE HOGA */}
            <button type="submit" className="auth-submit">
              {isLogin ? "Login" : (!isLogin && signupOtpSent ? "Verify & Create Account" : "Send Verification OTP")}
            </button>
            
            {message && <p style={{ color: 'teal', textAlign: 'center', marginTop: '10px' }}>{message}</p>}
          </form>
        )}

        {!isForgotPass && (
          <div className="auth-bottom">
            {isLogin ? (
              <p>Don't have an account? <button type="button" onClick={() => { setIsLogin(false); setMessage(''); }}>Register</button></p>
            ) : (
              <p>Already have an account? <button type="button" onClick={() => { setIsLogin(true); setMessage(''); }}>Login</button></p>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default Auth;