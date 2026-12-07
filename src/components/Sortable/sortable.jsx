// import React, { useState, useEffect, useCallback } from "react";
// import "./Sortable.css";

// export default function SortableQuestion({
//   questionData,
//   onPointsUpdated,
//   onNextQuestion,
//   canGoPrev = false,
//   onPrevQuestion,
//   savedState = null,
//   onSaveState,
//   nextLabel = "המשך"
  
// }) {
//   const [items, setItems] = useState([]);
//   const [selectedIndex, setSelectedIndex] = useState(null);
//   const [submitted, setSubmitted] = useState(false);
//   const [points, setPoints] = useState(0);

//   const title = questionData?.title || "";
//   const subtitle = questionData?.subtitle || "";
//   const directions = questionData?.directions || "";
//   const correctList = questionData?.correctList || [];

//   const shuffleList = useCallback((sourceList) => {
//     const arr = [...sourceList];
//     if (arr.length <= 1) return arr;

//     do {
//       for (let i = arr.length - 1; i > 0; i--) {
//         const j = Math.floor(Math.random() * (i + 1));
//         [arr[i], arr[j]] = [arr[j], arr[i]];
//       }
//     } while (arr.every((item, index) => item === sourceList[index]));

//     return arr;
//   }, []);

//   useEffect(() => {
//     if (savedState && savedState.submitted) {
//       setItems(Array.isArray(savedState.items) ? savedState.items : shuffleList(correctList));
//       setSelectedIndex(null);
//       setSubmitted(true);
//       setPoints(savedState.points || 0);
//     } else {
//       setItems(shuffleList(correctList));
//       setSelectedIndex(null);
//       setSubmitted(false);
//       setPoints(0);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [questionData, shuffleList]);

//   const selectStep = (index) => {
//     if (submitted) return;

//     if (selectedIndex === null) {
//       setSelectedIndex(index);
//       return;
//     }

//     if (selectedIndex === index) {
//       setSelectedIndex(null);
//       return;
//     }

//     const updated = [...items];
//     const temp = updated[selectedIndex];
//     updated[selectedIndex] = updated[index];
//     updated[index] = temp;

//     setItems(updated);
//     setSelectedIndex(null);
//   };

//   const submit = () => {
//     setSubmitted(true);

//     let correct = 0;
//     items.forEach((item, index) => {
//       if (item === correctList[index]) {
//         correct++;
//       }
//     });

//     const calculatedPoints = correct * 5;
//     setPoints(calculatedPoints);

//     if (typeof onSaveState === "function") {
//       onSaveState({
//         items,
//         submitted: true,
//         points: calculatedPoints,
//       });
//     }
//   };

//   const stepClass = (index) => {
//     if (!submitted) {
//       return selectedIndex === index ? "selected" : "";
//     }

//     return items[index] === correctList[index] ? "correct" : "wrong";
//   };

//   const nextQuestion = () => {
//     onPointsUpdated(points);

//     setTimeout(() => {
//       onNextQuestion();
//     }, 180);
//   };

//   return (
//     <div id="sortable">
//       <div className="question-container">
//         <div className="question-header">
//           <h2 className="question-title">{title}</h2>
//           {directions && <p className="question-directions">{directions}</p>}
//         </div>

//         <div className="steps-container">
//           {subtitle && <p className="question-subtitle">{subtitle}</p>}

//           {items.map((item, index) => {
//             const stateClass = stepClass(index);
//             const hasBrickStuds =
//               stateClass === "selected" || stateClass === "correct" || stateClass === "wrong";

//             return (
//               <div
//                 key={`${item}-${index}`}
//                 className={`step ${stateClass} ${hasBrickStuds ? "has-studs" : ""}`}
//                 onClick={() => selectStep(index)}
//               >
//                 {hasBrickStuds && (
//                   <span className="step-lego-studs">
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                   </span>
//                 )}
//                 {item}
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
//               disabled={items.length === 0}
//             >
//               <span className="btn-lego-studs">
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


import React, { useState, useEffect, useCallback } from "react";
import "./Sortable.css";

export default function SortableQuestion({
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
  const [items, setItems] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [points, setPoints] = useState(0);

  const title = questionData?.title || "";
  const subtitle = questionData?.subtitle || "";
  const directions = questionData?.directions || "";
  const correctList = questionData?.correctList || [];

  const shuffleList = useCallback((sourceList) => {
    const arr = [...sourceList];
    if (arr.length <= 1) return arr;

    do {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    } while (arr.every((item, index) => item === sourceList[index]));

    return arr;
  }, []);

  useEffect(() => {
      const correctSteps = Array.isArray(questionData?.correctList)
        ? questionData.correctList
        : [];

      if (showCorrectSolutions) {
        setItems([...correctSteps]);
        setSelectedIndex(null);
        setSubmitted(true);
        setPoints(0);
      } else if (savedState && savedState.submitted) {
        setItems(
          Array.isArray(savedState.items)
            ? savedState.items
            : shuffleList(correctSteps)
        );
        setSelectedIndex(null);
        setSubmitted(true);
        setPoints(savedState.points || 0);
      } else {
        setItems(shuffleList(correctSteps));
        setSelectedIndex(null);
        setSubmitted(false);
        setPoints(0);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [questionData, showCorrectSolutions]);

  const selectStep = (index) => {
    if (submitted) return;

    if (selectedIndex === null) {
      setSelectedIndex(index);
      return;
    }

    if (selectedIndex === index) {
      setSelectedIndex(null);
      return;
    }

    const updated = [...items];
    const temp = updated[selectedIndex];
    updated[selectedIndex] = updated[index];
    updated[index] = temp;

    setItems(updated);
    setSelectedIndex(null);
  };

  const submit = () => {
    setSubmitted(true);

    let correct = 0;
    items.forEach((item, index) => {
      if (item === correctList[index]) {
        correct++;
      }
    });

    const calculatedPoints = correct * 5;
    setPoints(calculatedPoints);

    if (typeof onSaveState === "function") {
      onSaveState({
        items,
        submitted: true,
        points: calculatedPoints,
      });
    }
  };

  const stepClass = (index) => {
    if (!submitted) {
      return selectedIndex === index ? "selected" : "";
    }

    return items[index] === correctList[index] ? "correct" : "wrong";
  };

  const nextQuestion = () => {
    onPointsUpdated(points);

    setTimeout(() => {
      onNextQuestion();
    }, 180);
  };

  return (
    <div id="sortable">
      <div className="question-container">
        <div className="question-header">
          <h2 className="question-title">{title}</h2>
          {directions && <p className="question-directions">{directions}</p>}
        </div>

        <div className="steps-container">
          {subtitle && <p className="question-subtitle">{subtitle}</p>}

          {items.map((item, index) => {
            const stateClass = stepClass(index);
            const hasBrickStuds =
              stateClass === "selected" || stateClass === "correct" || stateClass === "wrong";

            return (
              <div
                key={`${item}-${index}`}
                className={`step ${stateClass} ${hasBrickStuds ? "has-studs" : ""}`}
                onClick={() => selectStep(index)}
              >
                {hasBrickStuds && (
                  <span className="step-lego-studs">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </span>
                )}
                {item}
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
              disabled={items.length === 0}
            >
              <span className="btn-lego-studs">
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
              </span>
              {nextLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}