import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import { SignupForm } from "./components/Auth/SignupForm.jsx";
import { LoginForm } from "./components/Auth/LoginForm.jsx";

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page Route */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/signupForm" element={<SignupForm />} />
        <Route path="/loginForm" element={<LoginForm />} />
        {/* <Route path="/" element={<LandingPage />} /> */}
        
        
        
        
      </Routes>
    </Router>
  );
}

export default App;
