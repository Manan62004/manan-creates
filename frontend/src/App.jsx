import { useState, useEffect } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Home from "./pages/Home";
import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";
import ProjectsPage from "./components/Projects/ProjectsPage";
import ServicesPage from "./pages/ServicesPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/PrivacyPolicyPage";
import TermsAndConditions from "./pages/TermsAndConditions";
import Auth from "./pages/Auth";
import Templates from "./pages/Templates";
import Dashboard from "./components/Dashboard";
import FeatureDetails from "./pages/FeaturesDetails";
import Admin from "./components/Admin";


const ScrolltoTop = () => {

  const { pathname, hash } = useLocation();

  useEffect(() => {

    if (hash) return;

    window.scrollTo(0, 0);

  }, [pathname, hash]);

  return null;
};


function AppContent() {

  const location = useLocation();

  const hideFooter = location.pathname === "/auth";

  return (
    <>
      <ScrolltoTop />

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/templates" element={<Templates/>}/>

        <Route
          path="/projects"
          element={<ProjectsPage />}
        />

        <Route
          path="/services"
          element={<ServicesPage />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/privacy-policy"
          element={<Privacy />}
        />

        <Route
          path="/terms-conditions"
          element={<TermsAndConditions />}
        />

        <Route
          path="/auth"
          element={<Auth />}
        />
        
        <Route 
          path="/dashboard" 
          element={<Dashboard/>}
        />

        <Route
        path="/features"
        element={<FeatureDetails/>}
        />

        <Route path="/admin" element={<Admin/>}/>
        

      </Routes>

      {!hideFooter && <Footer />}
    </>
  );
}


function App() {

  const [loading, setLoading] = useState(true);

  return (
    <>
      <BrowserRouter>

        <AppContent />

      </BrowserRouter>

      {loading && (
        <LoadingScreen
          onFinish={() => setLoading(false)}
        />
      )}
    </>
  );
}


export default App;