// import React, { useState, useEffect } from "react";
// import "./AmericanQuestion.css";

// export default function AmericanQuestion({
//   questionData,
//   onPointsUpdated,
//   onNextQuestion,
//   canGoPrev = false,
//   onPrevQuestion,
//   savedState = null,
//   onSaveState,
//   nextLabel = "המשך"
// }) {
//   const [selectedAns, setSelectedAns] = useState(-1);
//   const [isClicked, setIsClicked] = useState(false);
//   const [moving, setMoving] = useState(false);

//   useEffect(() => {
//     if (savedState && savedState.isClicked) {
//       setSelectedAns(typeof savedState.selectedAns === "number" ? savedState.selectedAns : -1);
//       setIsClicked(true);
//       setMoving(false);
//     } else {
//       setSelectedAns(-1);
//       setIsClicked(false);
//       setMoving(false);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [questionData]);

//   const handleSelectAns = (index) => {
//     if (isClicked) return;
//     setSelectedAns(index);
//     setIsClicked(true);

//     if (typeof onSaveState === "function") {
//       onSaveState({
//         selectedAns: index,
//         isClicked: true,
//       });
//     }
//   };

//   const handleMoveOn = () => {
//     if (selectedAns === -1) {
//       alert("נא לבחור תשובה לפני שממשיכים!");
//       return;
//     }

//     setMoving(true);

//     const points = selectedAns === questionData.correct ? 7.5 : 0;
//     onPointsUpdated(points);

//     if (typeof onSaveState === "function") {
//       onSaveState({
//         selectedAns,
//         isClicked: true,
//       });
//     }

//     setTimeout(() => {
//       onNextQuestion();
//     }, 180);
//   };

//   return (
//     <div id="american">
//       <div className="question-container">
//         <div className="question-header">
//           <h2 className="question-title">{questionData.title}</h2>
//         </div>

//         <div className="answers-grid">
//           <p className="question-subtitle">{questionData.subtitle}</p>

//           {questionData.answers.map((answer, index) => {
//             const isSelected = isClicked && index === selectedAns;
//             const isCorrectAns = isSelected && index === questionData.correct;
//             const isWrongAns = isSelected && index !== questionData.correct;

//             return (
//               <button
//                 key={index}
//                 type="button"
//                 className={`answer-card ${isSelected ? "has-studs" : ""} ${
//                   isCorrectAns ? "correct-ans" : ""
//                 } ${isWrongAns ? "wrong-ans" : ""}`}
//                 onClick={() => handleSelectAns(index)}
//                 disabled={isClicked}
//               >
//                 {isSelected && (
//                   <span className="card-lego-studs">
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                   </span>
//                 )}
//                 {answer}
//               </button>
//             );
//           })}
//         </div>

//         <div className={`nav-buttons-row ${canGoPrev ? "has-prev" : ""}`}>
//           {canGoPrev && (
//             <button
//               type="button"
//               className="move-on prev-btn"
//               onClick={onPrevQuestion}
//             >
//               <span className="btn-lego-studs">
//                 <span></span>
//                 <span></span>
//                 <span></span>
//                 <span></span>
//               </span>
//               הקודם
//             </button>
//           )}

//           <button
//             type="button"
//             className={`move-on next-btn ${moving ? "pressed" : ""}`}
//             onClick={handleMoveOn}
//           >
//             <span className="btn-lego-studs">
//               <span></span>
//               <span></span>
//               <span></span>
//               <span></span>
//               <span></span>
//             </span>
//             {/* המשך */}
//             {nextLabel}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }




import React, { useState, useEffect } from "react";
import "./AmericanQuestion.css";

export default function AmericanQuestion({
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
  const [selectedAns, setSelectedAns] = useState(-1);
  const [isClicked, setIsClicked] = useState(false);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    if (showCorrectSolutions) {
      setSelectedAns(typeof questionData?.correct === "number" ? questionData.correct : -1);
      setIsClicked(true);
      setMoving(false);
    } else if (savedState && savedState.isClicked) {
      setSelectedAns(typeof savedState.selectedAns === "number" ? savedState.selectedAns : -1);
      setIsClicked(true);
      setMoving(false);
    } else {
      setSelectedAns(-1);
      setIsClicked(false);
      setMoving(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionData, showCorrectSolutions]);

  const handleSelectAns = (index) => {
    if (isClicked) return;
    setSelectedAns(index);
    setIsClicked(true);

    if (typeof onSaveState === "function") {
      onSaveState({
        selectedAns: index,
        isClicked: true,
      });
    }
  };

  const handleMoveOn = () => {
    if (showCorrectSolutions) {
      setMoving(true);
      setTimeout(() => {
        onNextQuestion();
      }, 180);
      return;
    }

    if (selectedAns === -1) {
      alert("נא לבחור תשובה לפני שממשיכים!");
      return;
    }

    setMoving(true);

    const points = selectedAns === questionData.correct ? 7.5 : 0;
    onPointsUpdated(points);

    if (typeof onSaveState === "function") {
      onSaveState({
        selectedAns,
        isClicked: true,
      });
    }

    setTimeout(() => {
      onNextQuestion();
    }, 180);
  };

  return (
    <div id="american">
      <div className="question-container">
        <div className="question-header">
          <h2 className="question-title">{questionData.title}</h2>
        </div>

        <div className="answers-grid">
          <p className="question-subtitle">{questionData.subtitle}</p>

          {questionData.answers.map((answer, index) => {
            const isSelected = isClicked && index === selectedAns;
            const isCorrectAns = isSelected && index === questionData.correct;
            const isWrongAns = isSelected && index !== questionData.correct;

            return (
              <button
                key={index}
                type="button"
                className={`answer-card ${isSelected ? "has-studs" : ""} ${
                  isCorrectAns ? "correct-ans" : ""
                } ${isWrongAns ? "wrong-ans" : ""}`}
                onClick={() => handleSelectAns(index)}
                disabled={isClicked}
              >
                {isSelected && (
                  <span className="card-lego-studs">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </span>
                )}
                {answer}
              </button>
            );
          })}
        </div>

        <div className={`nav-buttons-row ${canGoPrev ? "has-prev" : ""}`}>
          {canGoPrev && (
            <button
              type="button"
              className="move-on prev-btn"
              onClick={onPrevQuestion}
            >
              <span className="btn-lego-studs">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </span>
              הקודם
            </button>
          )}

          <button
            type="button"
            className={`move-on next-btn ${moving ? "pressed" : ""}`}
            onClick={handleMoveOn}
          >
            <span className="btn-lego-studs">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </span>
            {nextLabel}
          </button>
        </div>
      </div>
    </div>
  );
}