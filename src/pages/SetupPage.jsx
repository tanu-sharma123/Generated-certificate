import React from "react";
import { useNavigate } from "react-router-dom";
import ThemeCard from "../components/ThemeCard";

function SetupPage() {
  const navigate = useNavigate();

  
  const themes = [
    {
      id: 1,
      name: "Classic Blue Theme",
      bgGradient: "linear-gradient(to bottom, #e0f2ff, #60a5fa)",
      borderColor: "#627bb2ff",
      textColor: "#1e3a8a",
      previewText: "Classic Certificate",
    },
    {
      id: 2,
      name: "Modern Minimal Theme",
      bgGradient: "linear-gradient(to bottom, #4b5d6fff, #d1d5db)",
      borderColor: "#8191aeff",
      textColor: "#111827",
      previewText: "Minimal Certificate",
    },
    {
      id: 3,
      name: "Elegant Gold Theme",
      bgGradient: "linear-gradient(to bottom, #fff8e7, #a7a18cff)",
      borderColor: "#b45309",
      textColor: "#78350f",
      previewText: "Elegant Certificate",
    },
    {
      id: 4,
      name: "Creative Abstract Theme",
      bgGradient: "linear-gradient(135deg, #f9a8d4, #a78bfa)",
      borderColor: "#6f5586ff",
      textColor: "#6b21a8",
      previewText: "Abstract Certificate",
    },
    {
      id: 5,
      name: "White Template Theme",
      bgGradient: "white",
      borderColor: "#d1d5db",
      textColor: "#374151",
      previewText: "Blank Certificate",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
        Choose a Certificate Theme
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {themes.map((theme) => (
          <ThemeCard
            key={theme.id}
            name={theme.name}
            theme={theme} 
            onClick={() => navigate("/editor", { state: { theme } })}
          />
        ))}
      </div>
    </div>
  );
}

export default SetupPage;
