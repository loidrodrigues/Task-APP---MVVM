import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HeroPage from "../pages/HeroPage";
import LoginPage from "@/pages/LoginPage";
import NavBar from "@/components/mycomponents/NavBar";
import Dashboard from "@/pages/Dashboard";

export default function RoutesConfig() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HeroPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}
