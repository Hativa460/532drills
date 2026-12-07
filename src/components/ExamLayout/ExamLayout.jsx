import React from "react";
import "./ExamLayout.css";

export default function ExamLayout({ children, roleClass = "" }) {
  return (
    <div
      className={`exam-page ${roleClass}`}
      dir="rtl"
    >
        <header className="page-logos">
          <img src="/src/assets/media/logo-left.png" alt="סמל יחידה" />
          <img src="/src/assets/media/logo-right.png" alt="סמל יחידה" />
          <img className="gapa-symbol" src="/src/assets/media/GapaSymbol.png" alt="סמל יחידה" />
        </header>

      <main className="exam-content">
        {children}
      </main>
    </div>
  );
}