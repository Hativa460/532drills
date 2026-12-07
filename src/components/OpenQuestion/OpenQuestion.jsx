// import React, { useState, useEffect } from "react";
// import "./OpenQuestion.css";

// const legoSoldierImg = "src/assets/media/standing-solider.png";

// export default function OpenQuestion({
//   questionData,
//   onPointsUpdated,
//   onNextQuestion,
//   canGoPrev = false,
//   onPrevQuestion,
//   savedState = null,
//   onSaveState,
//   nextLabel = "המשך"
// }) {
//   const [userAnswer, setUserAnswer] = useState("");
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [isCorrect, setIsCorrect] = useState(false);
//   const [showOverlay, setShowOverlay] = useState(false);
//   const [readyForNext, setReadyForNext] = useState(false);

//   useEffect(() => {
//     if (savedState && savedState.isSubmitted) {
//       setUserAnswer(savedState.userAnswer || "");
//       setIsSubmitted(true);
//       setIsCorrect(Boolean(savedState.isCorrect));
//       setShowOverlay(false);
//       setReadyForNext(true);
//     } else {
//       setUserAnswer("");
//       setIsSubmitted(false);
//       setIsCorrect(false);
//       setShowOverlay(false);
//       setReadyForNext(false);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [questionData]);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (readyForNext) {
//       onNextQuestion();
//       return;
//     }

//     if (!userAnswer.trim()) {
//       alert("נא להזין תשובה לפני שממשיכים!");
//       return;
//     }

//     const keywords = questionData.keywords || [];
//     let matchedKeywordsCount = 0;

//     keywords.forEach((keyword) => {
//       if (userAnswer.includes(keyword)) {
//         matchedKeywordsCount++;
//       }
//     });

//     const totalKeywords = keywords.length > 0 ? keywords.length : 1;
//     const ratio = matchedKeywordsCount / totalKeywords;
//     const isPass = ratio >= 0.5;
//     const points = Math.round(ratio * 10);

//     setIsSubmitted(true);
//     setIsCorrect(isPass);
//     onPointsUpdated(points);
//     setShowOverlay(true);

//     if (typeof onSaveState === "function") {
//       onSaveState({
//         userAnswer,
//         isSubmitted: true,
//         isCorrect: isPass,
//       });
//     }
//   };

//   const handleCloseOverlay = () => {
//     setShowOverlay(false);
//     setReadyForNext(true);
//   };

//   return (
//     <div id="open-question">
//       <div className="question-header">
//         <h2 className="question-title">{questionData.title}</h2>
//         <p className="question-subtitle">{questionData.subtitle}</p>
//       </div>

//       <div className="question-body">
//         <form onSubmit={handleSubmit} className="open-form">
//           <div className="lego-textarea-box">
//             <div className="lego-studs white-studs">
//               <span></span>
//               <span></span>
//               <span></span>
//               <span></span>
//             </div>
//             <textarea
//               className="answer-textarea"
//               value={userAnswer}
//               onChange={(e) => setUserAnswer(e.target.value)}
//               placeholder="כתבו את התשובה כאן..."
//               rows="6"
//               disabled={isSubmitted}
//             />
//           </div>

//           {isSubmitted && (
//             <div className={`result-badge ${isCorrect ? "correct-ans" : "wrong-ans"}`}>
//               {isCorrect ? "תשובה נכונה!" : "התשובה אינה מלאה"}
//             </div>
//           )}

//           <div className={`nav-buttons-row ${canGoPrev ? "has-prev" : ""}`}>
//             {canGoPrev && (
//               <button
//                 type="button"
//                 className="submit-ans-btn prev-btn"
//                 onClick={onPrevQuestion}
//               >
//                 <span className="lego-studs yellow-studs">
//                   <span></span>
//                   <span></span>
//                   <span></span>
//                   <span></span>
//                 </span>
//                 הקודם
//               </button>
//             )}

//             <button type="submit" className="submit-ans-btn next-btn">
//               <span className="lego-studs yellow-studs">
//                 <span></span>
//                 <span></span>
//                 <span></span>
//                 <span></span>
//               </span>
//               {/* {readyForNext ? "המשך" : "הגש תשובה"} */}
//               {readyForNext ? nextLabel : "הגש תשובה"}
//             </button>
//           </div>
//         </form>
//       </div>

//       {showOverlay && (
//         <div className="modal-overlay">
//           <div className="soldier-overlay-stage">
//             <div className="speech-bubble-box">
//               <button
//                 type="button"
//                 className="close-btn"
//                 onClick={handleCloseOverlay}
//                 aria-label="סגור חלון תשובה"
//               >
//                 ×
//               </button>

//               <h3>התשובה המלאה{questionData.title ? ` — ${questionData.title}` : ""}:</h3>
//               <p>{questionData.correct}</p>
//             </div>

//             <div className="lego-soldier-wrap">
//               {legoSoldierImg && (
//                 <img
//                   src={legoSoldierImg}
//                   alt="חייל לגו"
//                   className="lego-soldier-img"
//                 />
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




import React, { useState, useEffect } from "react";
import "./OpenQuestion.css";

const legoSoldierImg = "src/assets/media/standing-solider.png";

export default function OpenQuestion({
  questionData,
  onPointsUpdated,
  onNextQuestion,
  canGoPrev = false,
  onPrevQuestion,
  savedState = null,
  onSaveState,
  nextLabel = "המשך",
  showCorrectSolutions = false,
}) {
  const [userAnswer, setUserAnswer] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [readyForNext, setReadyForNext] = useState(false);

  useEffect(() => {
    if (showCorrectSolutions) {
      setUserAnswer(questionData?.correct || "");
      setIsSubmitted(true);
      setIsCorrect(true);
      setShowOverlay(true);
      setReadyForNext(true);
    } else if (savedState && savedState.isSubmitted) {
      setUserAnswer(savedState.userAnswer || "");
      setIsSubmitted(true);
      setIsCorrect(Boolean(savedState.isCorrect));
      setShowOverlay(false);
      setReadyForNext(true);
    } else {
      setUserAnswer("");
      setIsSubmitted(false);
      setIsCorrect(false);
      setShowOverlay(false);
      setReadyForNext(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionData, showCorrectSolutions]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (readyForNext) {
      onNextQuestion();
      return;
    }

    if (!userAnswer.trim()) {
      alert("נא להזין תשובה לפני שממשיכים!");
      return;
    }

    const keywords = questionData.keywords || [];
    let matchedKeywordsCount = 0;

    keywords.forEach((keyword) => {
      if (userAnswer.includes(keyword)) {
        matchedKeywordsCount++;
      }
    });

    const totalKeywords = keywords.length > 0 ? keywords.length : 1;
    const ratio = matchedKeywordsCount / totalKeywords;
    const isPass = ratio >= 0.5;
    const points = Math.round(ratio * 10);

    setIsSubmitted(true);
    setIsCorrect(isPass);
    onPointsUpdated(points);
    setShowOverlay(true);

    if (typeof onSaveState === "function") {
      onSaveState({
        userAnswer,
        isSubmitted: true,
        isCorrect: isPass,
      });
    }
  };

  const handleCloseOverlay = () => {
    setShowOverlay(false);
    setReadyForNext(true);
  };

  return (
    <div id="open-question">
      <div className="question-header">
        <h2 className="question-title">{questionData.title}</h2>
        <p className="question-subtitle">{questionData.subtitle}</p>
      </div>

      <div className="question-body">
        <form onSubmit={handleSubmit} className="open-form">
          <div className="lego-textarea-box">
            <div className="lego-studs white-studs">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <textarea
              className="answer-textarea"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="כתבו את התשובה כאן..."
              rows="6"
              disabled={isSubmitted}
            />
          </div>

          {isSubmitted && (
            <div className={`result-badge ${isCorrect ? "correct-ans" : "wrong-ans"}`}>
              {isCorrect ? "תשובה נכונה!" : "התשובה אינה מלאה"}
            </div>
          )}

          <div className={`nav-buttons-row ${canGoPrev ? "has-prev" : ""}`}>
            {canGoPrev && (
              <button
                type="button"
                className="submit-ans-btn prev-btn"
                onClick={onPrevQuestion}
              >
                <span className="lego-studs yellow-studs">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
                הקודם
              </button>
            )}

            <button type="submit" className="submit-ans-btn next-btn">
              <span className="lego-studs yellow-studs">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </span>
              {readyForNext ? nextLabel : "הגש תשובה"}
            </button>
          </div>
        </form>
      </div>

      {showOverlay && (
        <div className="modal-overlay">
          <div className="soldier-overlay-stage">
            <div className="speech-bubble-box">
              <button
                type="button"
                className="close-btn"
                onClick={handleCloseOverlay}
                aria-label="סגור חלון תשובה"
              >
                ×
              </button>

              <h3>התשובה המלאה{questionData.title ? ` — ${questionData.title}` : ""}:</h3>
              <p>{questionData.correct}</p>
            </div>

            <div className="lego-soldier-wrap">
              {legoSoldierImg && (
                <img
                  src={legoSoldierImg}
                  alt="חייל לגו"
                  className="lego-soldier-img"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}