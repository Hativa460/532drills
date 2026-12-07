// import React, { useState, useEffect, useCallback } from "react";
// import "./SequenceOperations.css";

// export default function SequenceOperations({
//   questionData,
//   onPointsUpdated,
//   onNextQuestion,
//   canGoPrev = false,
//   onPrevQuestion,
//   savedState = null,
//   onSaveState,
//   nextLabel = "המשך"
// }) {
//   const [slots, setSlots] = useState(["", "", "", ""]);
//   const [availableOptions, setAvailableOptions] = useState([]);
//   const [selectedOption, setSelectedOption] = useState(null);
//   const [submitted, setSubmitted] = useState(false);
//   const [points, setPoints] = useState(0);

//   const title = questionData?.title || "";
//   const directions = questionData?.directions || "";
//   const subtitle = questionData?.subtitle || "";
//   const options = questionData?.options || [];
//   const correctList = questionData?.correctList || [];

//   const isComplete = slots.length > 0 && slots.every((slot) => slot !== "");
//   const isFiveSteps = slots.length === 5;

//   const resetQuestion = useCallback(() => {
//     setSlots(new Array(correctList.length || 4).fill(""));
//     setAvailableOptions([...options]);
//     setSelectedOption(null);
//     setSubmitted(false);
//     setPoints(0);
//   }, [correctList.length, options]);

//   useEffect(() => {
//     if (savedState && savedState.submitted) {
//       setSlots(
//         Array.isArray(savedState.slots)
//           ? savedState.slots
//           : new Array(correctList.length || 4).fill("")
//       );
//       setAvailableOptions(
//         Array.isArray(savedState.availableOptions) ? savedState.availableOptions : []
//       );
//       setSelectedOption(null);
//       setSubmitted(true);
//       setPoints(savedState.points || 0);
//     } else {
//       resetQuestion();
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [questionData]);

//   const selectOption = (index) => {
//     if (submitted) return;
//     setSelectedOption(index);
//   };

//   const selectSlot = (index) => {
//     if (submitted) return;

//     const updatedSlots = [...slots];
//     const updatedAvailable = [...availableOptions];

//     if (selectedOption === null) {
//       if (updatedSlots[index] !== "") {
//         updatedAvailable.push(updatedSlots[index]);
//         updatedSlots[index] = "";
//         setSlots(updatedSlots);
//         setAvailableOptions(updatedAvailable);
//       }
//       return;
//     }

//     if (updatedSlots[index] !== "") {
//       updatedAvailable.push(updatedSlots[index]);
//     }

//     const chosenOption = updatedAvailable[selectedOption];
//     updatedSlots[index] = chosenOption;
//     updatedAvailable.splice(selectedOption, 1);

//     setSlots(updatedSlots);
//     setAvailableOptions(updatedAvailable);
//     setSelectedOption(null);
//   };

//   const submit = () => {
//     if (!isComplete || submitted) return;
//     setSubmitted(true);
//     let score = 0;

//     slots.forEach((item, index) => {
//       if (item === correctList[index]) {
//         score += 5;
//       }
//     });

//     setPoints(score);

//     if (typeof onSaveState === "function") {
//       onSaveState({
//         slots,
//         availableOptions,
//         submitted: true,
//         points: score,
//       });
//     }
//   };

//   const stepClass = (index) => {
//     if (!submitted) {
//       return "";
//     }
//     return slots[index] === correctList[index] ? "correct" : "wrong";
//   };

//   const nextQuestion = () => {
//     onPointsUpdated(points);
//     setTimeout(() => {
//       onNextQuestion();
//     }, 180);
//   };

//   return (
//     <div id="sequence">
//       <div className="question-container">
//         <div className="question-header">
//           <h2 className="question-title">{title}</h2>
//           {directions && <p className="question-directions">{directions}</p>}
//         </div>

//         <div className="container">
//           {subtitle && <p className="question-subtitle">{subtitle}</p>}
//           <div className={`steps ${isFiveSteps ? "five-steps" : ""}`}>
//             {slots.map((step, index) => {
//               const stateClass = stepClass(index);
//               const isFilled = Boolean(step);
//               const isDashed = !isFilled && !stateClass;

//               return (
//                 <div
//                   key={index}
//                   className={`step-box ${isDashed ? "dashed-slot" : ""} ${
//                     isFilled ? "filled" : ""
//                   } ${stateClass}`}
//                   onClick={() => selectSlot(index)}
//                 >
//                   <span className={`slot-lego-studs ${isDashed ? "dashed-studs" : "solid-studs"}`}>
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                   </span>

//                   {step ? (
//                     <span>{step}</span>
//                   ) : (
//                     <span className="placeholder">שלב {index + 1}</span>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         <div className="options-container">
//           <div className="options">
//             {availableOptions.map((option, index) => {
//               const isSelected = selectedOption === index;

//               return (
//                 <div
//                   key={`${option}-${index}`}
//                   className={`option ${isSelected ? "selected" : ""}`}
//                   onClick={() => selectOption(index)}
//                 >
//                   {isSelected && (
//                     <span className="option-lego-studs">
//                       <span></span>
//                       <span></span>
//                       <span></span>
//                     </span>
//                   )}
//                   {option}
//                 </div>
//               );
//             })}
//           </div>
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
import "./SequenceOperations.css";

export default function SequenceOperations({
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
  const [slots, setSlots] = useState(["", "", "", ""]);
  const [availableOptions, setAvailableOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [points, setPoints] = useState(0);

  const title = questionData?.title || "";
  const directions = questionData?.directions || "";
  const subtitle = questionData?.subtitle || "";
  const options = questionData?.options || [];
  const correctList = questionData?.correctList || [];

  const isComplete = slots.length > 0 && slots.every((slot) => slot !== "");
  const isFiveSteps = slots.length === 5;

  const resetQuestion = useCallback(() => {
    setSlots(new Array(correctList.length || 4).fill(""));
    setAvailableOptions([...options]);
    setSelectedOption(null);
    setSubmitted(false);
    setPoints(0);
  }, [correctList.length, options]);

  useEffect(() => {
    if (showCorrectSolutions) {
      setSlots([...correctList]);
      setAvailableOptions([]);
      setSelectedOption(null);
      setSubmitted(true);
      setPoints(0);
    } else if (savedState && savedState.submitted) {
      setSlots(
        Array.isArray(savedState.slots)
          ? savedState.slots
          : new Array(correctList.length || 4).fill("")
      );
      setAvailableOptions(
        Array.isArray(savedState.availableOptions) ? savedState.availableOptions : []
      );
      setSelectedOption(null);
      setSubmitted(true);
      setPoints(savedState.points || 0);
    } else {
      resetQuestion();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionData, showCorrectSolutions]);

  const selectOption = (index) => {
    if (submitted) return;
    setSelectedOption(index);
  };

  const selectSlot = (index) => {
    if (submitted) return;

    const updatedSlots = [...slots];
    const updatedAvailable = [...availableOptions];

    if (selectedOption === null) {
      if (updatedSlots[index] !== "") {
        updatedAvailable.push(updatedSlots[index]);
        updatedSlots[index] = "";
        setSlots(updatedSlots);
        setAvailableOptions(updatedAvailable);
      }
      return;
    }

    if (updatedSlots[index] !== "") {
      updatedAvailable.push(updatedSlots[index]);
    }

    const chosenOption = updatedAvailable[selectedOption];
    updatedSlots[index] = chosenOption;
    updatedAvailable.splice(selectedOption, 1);

    setSlots(updatedSlots);
    setAvailableOptions(updatedAvailable);
    setSelectedOption(null);
  };

  const submit = () => {
    if (!isComplete || submitted) return;
    setSubmitted(true);
    let score = 0;

    slots.forEach((item, index) => {
      if (item === correctList[index]) {
        score += 5;
      }
    });

    setPoints(score);

    if (typeof onSaveState === "function") {
      onSaveState({
        slots,
        availableOptions,
        submitted: true,
        points: score,
      });
    }
  };

  const stepClass = (index) => {
    if (!submitted) {
      return "";
    }
    return slots[index] === correctList[index] ? "correct" : "wrong";
  };

  const nextQuestion = () => {
    onPointsUpdated(points);
    setTimeout(() => {
      onNextQuestion();
    }, 180);
  };

  return (
    <div id="sequence">
      <div className="question-container">
        <div className="question-header">
          <h2 className="question-title">{title}</h2>
          {directions && <p className="question-directions">{directions}</p>}
        </div>

        <div className="container">
          {subtitle && <p className="question-subtitle">{subtitle}</p>}
          <div className={`steps ${isFiveSteps ? "five-steps" : ""}`}>
            {slots.map((step, index) => {
              const stateClass = stepClass(index);
              const isFilled = Boolean(step);
              const isDashed = !isFilled && !stateClass;

              return (
                <div
                  key={index}
                  className={`step-box ${isDashed ? "dashed-slot" : ""} ${
                    isFilled ? "filled" : ""
                  } ${stateClass}`}
                  onClick={() => selectSlot(index)}
                >
                  <span className={`slot-lego-studs ${isDashed ? "dashed-studs" : "solid-studs"}`}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </span>

                  {step ? (
                    <span>{step}</span>
                  ) : (
                    <span className="placeholder">שלב {index + 1}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="options-container">
          <div className="options">
            {availableOptions.map((option, index) => {
              const isSelected = selectedOption === index;

              return (
                <div
                  key={`${option}-${index}`}
                  className={`option ${isSelected ? "selected" : ""}`}
                  onClick={() => selectOption(index)}
                >
                  {isSelected && (
                    <span className="option-lego-studs">
                      <span></span>
                      <span></span>
                      <span></span>
                    </span>
                  )}
                  {option}
                </div>
              );
            })}
          </div>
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
              </span>
              {nextLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}