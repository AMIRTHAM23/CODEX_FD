import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Translator from "./components/Translator";
import RandomString from "./components/RandomString";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f2f2f2] flex flex-col items-center">

        {/* NAVBAR */}
        <nav className="w-full backdrop-blur-md bg-white/60 border-b border-gray-300 shadow-sm flex justify-center gap-10 py-5 text-[#333] font-medium">
          <Link to="/" className="hover:text-black transition">
            Translator
          </Link>
          <Link to="/random" className="hover:text-black transition">
            Random String
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Translator />} />
          <Route path="/random" element={<RandomString />} />
        </Routes>

      </div>
    </Router>
  );
}
