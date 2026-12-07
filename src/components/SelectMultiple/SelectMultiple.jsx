// import React, { useState, useEffect } from "react";
// import "./SelectMultiple.css";

// export default function SelectMultiple({
//   questionData,
//   onPointsUpdated,
//   onNextQuestion,
//   canGoPrev = false,
//   onPrevQuestion,
//   savedState = null,
//   onSaveState,
//   nextLabel = "המשך"
// }) {
//   const [selected, setSelected] = useState([]);
//   const [submitted, setSubmitted] = useState(false);
//   const [points, setPoints] = useState(0);

//   const isComplete = selected.length === 3;

//   useEffect(() => {
//     if (savedState && savedState.submitted) {
//       setSelected(Array.isArray(savedState.selected) ? savedState.selected : []);
//       setSubmitted(true);
//       setPoints(savedState.points || 0);
//     } else {
//       setSelected([]);
//       setSubmitted(false);
//       setPoints(0);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [questionData]);

//   const toggleOption = (index) => {
//     if (submitted) return;

//     if (selected.includes(index)) {
//       setSelected(selected.filter((i) => i !== index));
//     } else {
//       if (selected.length >= 3) {
//         return;
//       }
//       setSelected([...selected, index]);
//     }
//   };

//   const submit = () => {
//     if (!isComplete || submitted) return;
//     setSubmitted(true);
//     let score = 0;

//     selected.forEach((index) => {
//       if (questionData.correctAns.includes(index)) {
//         score += 5;
//       }
//     });

//     setPoints(score);

//     if (typeof onSaveState === "function") {
//       onSaveState({
//         selected,
//         submitted: true,
//         points: score,
//       });
//     }
//   };

//   const optionClass = (index) => {
//     if (!submitted) {
//       return selected.includes(index) ? "selected" : "";
//     }

//     const isSelected = selected.includes(index);
//     const isCorrect = questionData.correctAns.includes(index);

//     if (isSelected && isCorrect) {
//       return "correct";
//     }

//     if (isSelected && !isCorrect) {
//       return "wrong";
//     }

//     return "";
//   };

//   const nextQuestion = () => {
//     onPointsUpdated(points);
//     setTimeout(() => {
//       onNextQuestion();
//     }, 180);
//   };

//   const renderSubtitleWithLineBreak = (text) => {
//     if (!text) return null;
//     const parenIndex = text.indexOf("(");
//     if (parenIndex === -1) return text;

//     const beforeParen = text.slice(0, parenIndex).trim();
//     const fromParen = text.slice(parenIndex).trim();

//     return (
//       <>
//         {beforeParen}
//         <br />
//         {fromParen}
//       </>
//     );
//   };

//   return (
//     <div id="select-multiple">
//       <div className="question-container">
//         <div className="question-header">
//           <h2 className="question-title">{questionData.title}</h2>
//         </div>

//         <div className="options-container">
//           <p className="question-subtitle">
//             {renderSubtitleWithLineBreak(questionData.subtitle)}
//           </p>

//           {questionData.options.map((option, index) => {
//             const stateClass = optionClass(index);
//             const isSelected = selected.includes(index);
//             const hasBrickStuds =
//               stateClass === "selected" || stateClass === "correct" || stateClass === "wrong";

//             return (
//               <div
//                 key={index}
//                 className={`option-card ${stateClass} ${hasBrickStuds ? "has-studs" : ""}`}
//                 onClick={() => toggleOption(index)}
//               >
//                 {hasBrickStuds && (
//                   <span className="option-lego-studs">
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                   </span>
//                 )}

//                 <div className="option-text">
//                   {isSelected && <span className="selected-check"></span>}
//                   {option}
//                 </div>
//               </div>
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

//           {!submitted ? (
//             <button
//               type="button"
//               className="submit-btn"
//               onClick={submit}
//               disabled={!isComplete}
//             >
//               <span className="btn-lego-studs">
//                 <span></span>
//                 <span></span>
//                 <span></span>
//                 <span></span>
//                 <span></span>
//                 <span></span>
//               </span>
//               הגש
//             </button>
//           ) : (
//             <button
//               type="button"
//               className="move-on next-btn"
//               onClick={nextQuestion}
//             >
//               <span className="btn-lego-studs">
//                 <span></span>
//                 <span></span>
//                 <span></span>
//                 <span></span>
//                 <span></span>
//                 <span></span>
//               </span>
//               {/* המשך */}
//               {nextLabel}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useState, useEffect } from "react";
import "./SelectMultiple.css";

export default function SelectMultiple({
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
  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [points, setPoints] = useState(0);

  const isComplete = selected.length === 3;

  useEffect(() => {
    if (showCorrectSolutions) {
      const correctIndices = Array.isArray(questionData?.correctAns)
        ? questionData.correctAns
        : [];
      setSelected(correctIndices);
      setSubmitted(true);
      setPoints(0);
    } else if (savedState && savedState.submitted) {
      setSelected(Array.isArray(savedState.selected) ? savedState.selected : []);
      setSubmitted(true);
      setPoints(savedState.points || 0);
    } else {
      setSelected([]);
      setSubmitted(false);
      setPoints(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionData, showCorrectSolutions]);

  const toggleOption = (index) => {
    if (submitted) return;

    if (selected.includes(index)) {
      setSelected(selected.filter((i) => i !== index));
    } else {
      if (selected.length >= 3) {
        return;
      }
      setSelected([...selected, index]);
    }
  };

  const submit = () => {
    if (!isComplete || submitted) return;
    setSubmitted(true);
    let score = 0;

    selected.forEach((index) => {
      if (questionData.correctAns.includes(index)) {
        score += 5;
      }
    });

    setPoints(score);

    if (typeof onSaveState === "function") {
      onSaveState({
        selected,
        submitted: true,
        points: score,
      });
    }
  };

  const optionClass = (index) => {
    if (!submitted) {
      return selected.includes(index) ? "selected" : "";
    }

    const isSelected = selected.includes(index);
    const isCorrect = questionData.correctAns.includes(index);

    if (isSelected && isCorrect) {
      return "correct";
    }

    if (isSelected && !isCorrect) {
      return "wrong";
    }

    return "";
  };

  const nextQuestion = () => {
    onPointsUpdated(points);
    setTimeout(() => {
      onNextQuestion();
    }, 180);
  };

  const renderSubtitleWithLineBreak = (text) => {
    if (!text) return null;
    const parenIndex = text.indexOf("(");
    if (parenIndex === -1) return text;

    const beforeParen = text.slice(0, parenIndex).trim();
    const fromParen = text.slice(parenIndex).trim();

    return (
      <>
        {beforeParen}
        <br />
        {fromParen}
      </>
    );
  };

  return (
    <div id="select-multiple">
      <div className="question-container">
        <div className="question-header">
          <h2 className="question-title">{questionData.title}</h2>
        </div>

        <div className="options-container">
          <p className="question-subtitle">
            {renderSubtitleWithLineBreak(questionData.subtitle)}
          </p>

          {questionData.options.map((option, index) => {
            const stateClass = optionClass(index);
            const isSelected = selected.includes(index);
            const hasBrickStuds =
              stateClass === "selected" || stateClass === "correct" || stateClass === "wrong";

            return (
              <div
                key={index}
                className={`option-card ${stateClass} ${hasBrickStuds ? "has-studs" : ""}`}
                onClick={() => toggleOption(index)}
              >
                {hasBrickStuds && (
                  <span className="option-lego-studs">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </span>
                )}

                <div className="option-text">
                  {isSelected && <span className="selected-check"></span>}
                  {option}
                </div>
              </div>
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

          {!submitted ? (
            <button
              type="button"
              className="submit-btn"
              onClick={submit}
              disabled={!isComplete}
            >
              <span className="btn-lego-studs">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </span>
              הגש
            </button>
          ) : (
            <button
              type="button"
              className="move-on next-btn"
              onClick={nextQuestion}
            >
              <span className="btn-lego-studs">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </span>
              {nextLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}