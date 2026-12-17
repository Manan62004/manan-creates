import { useState, useEffect } from "react"
import logo from "./assets/images/logo.png"
import "./Navbar.css"
import { NavLink } from "react-router-dom"

import { useNavigate } from "react-router-dom"

const Navbar = () => {

    const navigate = useNavigate();


    const [menuOpen, setMenuOpen] = useState(false);
    const [userName, setUserName] = useState('');

    useEffect(() => {
        // Yahan 'userName' aayega (N capital)
        const storedName = localStorage.getItem('userName');
        if (storedName) {
            setUserName(storedName);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        setUserName('');
    };

    return (
        <>
        <header className="navbar-wrapper">
            <nav className="navbar">
                <div onClick={() => navigate("/")} className="navbar-left">
                    <img 
                        src={logo} 
                        alt="logo" 
                        className="navbar-logo" 
                        id="navbarLogo"
                    />
                    <span className="brand-name">
                        MANAN CREATES
                    </span>
                    {/* <NavLink to="/" className="brand-name">MANAN CREATES</NavLink> */}
                </div>

                <ul className={menuOpen ? "nav-links mobile-open" : "nav-links"}>
                    <li><NavLink to="/" className={({isActive}) => (isActive ? "active" : "not")}>Home</NavLink></li>
                    <li><NavLink to="/templates" className={({isActive}) => (isActive ? "active" : "not")}>Templates</NavLink></li>
                    <li><NavLink to="/projects" className={({isActive}) => (isActive ? "active" : "not")}>Projects</NavLink></li>
                    <li><NavLink to="/services" className={({isActive}) => (isActive ? "active" : "not")}>Services</NavLink></li>
                    <li><NavLink to="/about" className={({isActive}) => (isActive ? "active" : "not")}>About</NavLink></li>
                    <li><NavLink to="/contact" className={({isActive}) => (isActive ? "active" : "not")}>Contact</NavLink></li>
                </ul>

                {userName ? (
                    <div className="user-profile">
                        <NavLink to="/dashboard">Welcome, {userName}</NavLink>
                        <button onClick={handleLogout}
                        className="hire-btn"
                        style={{padding:'8px 15px'}}>Logout</button>
                    </div>
                ) : (
                    // Yahan NavLink laga diya taaki click karke Auth page par ja sake
                    <NavLink to="/auth" className="hire-btn">Sign Up</NavLink>
                )}

                <div 
                    className={menuOpen ? "hamburger active" : "hamburger"} 
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </nav>
        </header>
        </>
    )
}

export default Navbar;