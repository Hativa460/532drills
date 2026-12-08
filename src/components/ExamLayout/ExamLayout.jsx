import React from "react";
import "./ExamLayout.css";
import logoLeft from "../../assets/media/logo-left.png";
import logoRight from "../../assets/media/logo-right.png";
import gapaSymbol from "../../assets/media/GapaSymbol.png";

export default function ExamLayout({ children, roleClass = "" }) {
  return (
    <div
      className={`exam-page ${roleClass}`}
      dir="rtl"
    >
    <header className="page-logos">
      <img src={logoLeft} alt="סמל יחידה" />
      <img src={logoRight} alt="סמל יחידה" />
      <img className="gapa-symbol" src={gapaSymbol} alt="סמל יחידה" />
    </header> 

      <main className="exam-content">
        {children}
      </main>
    </div>
  );
}