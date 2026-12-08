import React from "react";
import "./EndPage.css";
import gunnerTank from "../../assets/media/solider-gunner.png";

export default function EndPage({
  score = 0,
  maxScore = null,
  onRestart,
  onReviewAnswers,
  onReviewSolutions
}) {
  return (
    <div id="end-page">
      <div className="end-container">
        <div className="end-header">
          <h2 className="end-title">סיימת את המבחן!</h2>
        </div>

        <div className="final-score-banner">
          <span className="final-score-label">הציון הסופי שלך</span>
          <div className="final-score-number">
            {score}
            {maxScore !== null && (
              <span className="final-score-max"> / {maxScore}</span>
            )}
          </div>
        </div>

        <div className="end-actions">

          <button
            type="button"
            className="restart-btn"
            onClick={onRestart}
          >
            <span className="btn-lego-studs">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </span>
            התחל מחדש
          </button>

          <button
            type="button"
            className="review-answers-btn" 
            onClick={onReviewAnswers}
            >
             התשובות שלי
            </button>

            <button
            type="button"
            className="review-solutions-btn"
            onClick={onReviewSolutions}
            >
             התשובות הנכונות
            </button>
        </div>
      </div>

        <div className="tank-container">
          <img
            src={gunnerTank}
            alt="טנק"
            className="hero-tank"
          />
        </div>
    </div>
  );
}

