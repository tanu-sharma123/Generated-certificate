import React from "react";
import CertificateTemplate from "./CertificateTemplate";

function ThemeCard({ name, theme, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl cursor-pointer transition-all duration-300 border-2 border-transparent hover:border-blue-500 p-4"
    >
      {  }
      <CertificateTemplate editable={false} theme={theme} />

      <h3 className="text-center text-lg font-semibold text-gray-700 mt-3">
        {name}
      </h3>
    </div>
  );
}

export default ThemeCard;

