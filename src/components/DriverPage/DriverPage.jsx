// import React, { useState } from "react";
// import textDriverData from "/textDriver.json";
// import AmericanQuestion from "../AmericanQuestion/AmericanQuestion.jsx";
// import OpenQuestion from "../OpenQuestion/OpenQuestion.jsx";
// import SelectMultiple from "../SelectMultiple/SelectMultiple.jsx";
// import SequenceOperations from "../SequenceOperations/SequenceOperations.jsx";
// import EndPage from "../EndPage/EndPage.jsx";
// import ExamLayout from "../ExamLayout/ExamLayout.jsx";

// export default function DriverPage({ onToEnd }) {
//   // מעקב אחרי מספר השאלה הנוכחית (1 עד 9)
//   const [question, setQuestion] = useState(1);
//   const [totalPoints, setTotalPoints] = useState(0);
//   const [isExamCompleted, setIsExamCompleted] = useState(false);
//   const [showEndPage, setShowEndPage] = useState(false);
//   const [savedAnswers, setSavedAnswers] = useState({});

//   const saveQuestionState = (questionNum, data) => {
//     setSavedAnswers((prev) => ({
//       ...prev,
//       [questionNum]: data,
//     }));
//   };

//   const goToNextQuestion = () => {
//     if (showEndPage) {
//       if (question < 9) {
//         setQuestion((prev) => prev + 1);
//       } else {
//         setShowEndPage(true);
//       }
//       return;
//     }

//     setQuestion((prev) => prev + 1);
//   };

//   const goToPrevQuestion = () => {
//     if (!isExamCompleted) return;
//     if (question > 1) {
//       setQuestion((prev) => prev - 1);
//     }
//   };

//   const addPoints = (points) => {
//     if (!isExamCompleted) {
//       setTotalPoints((prev) => prev + points);
//     }
//   };

//   const toFinal = (points) => {
//     const finalScore = isExamCompleted ? totalPoints : totalPoints + (points || 0);
//     if (!isExamCompleted) {
//       setTotalPoints(finalScore);
//       setIsExamCompleted(true);
//     }
//     setShowEndPage(true);
//     if (onToEnd) {
//       onToEnd(finalScore);
//     }
//   };

//   const handleReviewAnswers = () => {
//     setShowEndPage(false);
//     setQuestion(1);
//   };

//   const handleRestart = () => {
//     setQuestion(1);
//     setTotalPoints(0);
//     setIsExamCompleted(false);
//     setShowEndPage(false);
//     setSavedAnswers({});
//   };

//   const getQuestionProps = (questionNum) => ({
//   onPointsUpdated: addPoints,
//   onNextQuestion: questionNum === 9 ? toFinal : goToNextQuestion,
//   canGoPrev: isExamCompleted && question > 1,
//   onPrevQuestion: goToPrevQuestion,
//   savedState: savedAnswers[questionNum] || null,
//   onSaveState: (data) => saveQuestionState(questionNum, data),
//   nextLabel: questionNum === 9 ? "לסיום" : "המשך",
//   });


//   return (
//     <ExamLayout roleClass="role-driver">
//       <div className="driver-screen">
//         {showEndPage ? (
//           <EndPage
//             score={totalPoints}
//             onRestart={handleRestart}
//             onReviewAnswers={handleReviewAnswers}
//           />
//         ) : (
//           <>
//             {question === 1 && (
//               <OpenQuestion
//                 key={1}
//                 questionData={textDriverData.openQuestions[0]}
//                 {...getQuestionProps(1)}
//               />
//             )}

//             {question === 2 && (
//               <SelectMultiple
//                 key={2}
//                 questionData={textDriverData.selectMultiple[0]}
//                 {...getQuestionProps(2)}
//               />
//             )}

//             {question === 3 && (
//               <AmericanQuestion
//                 key={3}
//                 questionData={textDriverData.american[0]}
//                 {...getQuestionProps(3)}
//               />
//             )}

//             {question === 4 && (
//               <AmericanQuestion
//                 key={4}
//                 questionData={textDriverData.american[1]}
//                 {...getQuestionProps(4)}
//               />
//             )}

//             {question === 5 && (
//               <SequenceOperations
//                 key={5}
//                 questionData={textDriverData.SequenceOperations[0]}
//                 {...getQuestionProps(5)}
//               />
//             )}

//             {question === 6 && (
//               <AmericanQuestion
//                 key={6}
//                 questionData={textDriverData.american[2]}
//                 {...getQuestionProps(6)}
//               />
//             )}

//             {question === 7 && (
//               <OpenQuestion
//                 key={7}
//                 questionData={textDriverData.openQuestions[1]}
//                 {...getQuestionProps(7)}
//               />
//             )}

//             {question === 8 && (
//               <AmericanQuestion
//                 key={8}
//                 questionData={textDriverData.american[3]}
//                 {...getQuestionProps(8)}
//               />
//             )}

//             {question === 9 && (
//               <OpenQuestion
//                 key={9}
//                 questionData={textDriverData.openQuestions[2]}
//                 {...getQuestionProps(9)}
//               />
//             )}
//           </>
//         )}
//       </div>
//     </ExamLayout>
//   );
// }




// answer-btn



// import React, { useState } from "react";
// import textDriverData from "/textDriver.json";
// import AmericanQuestion from "../AmericanQuestion/AmericanQuestion.jsx";
// import OpenQuestion from "../OpenQuestion/OpenQuestion.jsx";
// import SelectMultiple from "../SelectMultiple/SelectMultiple.jsx";
// import SequenceOperations from "../SequenceOperations/SequenceOperations.jsx";
// import EndPage from "../EndPage/EndPage.jsx";
// import ExamLayout from "../ExamLayout/ExamLayout.jsx";

// export default function DriverPage({ onToEnd }) {
//   // מעקב אחרי מספר השאלה הנוכחית (1 עד 9)
//   const [question, setQuestion] = useState(1);
//   const [totalPoints, setTotalPoints] = useState(0);
//   const [isExamCompleted, setIsExamCompleted] = useState(false);
//   const [showEndPage, setShowEndPage] = useState(false);
//   const [savedAnswers, setSavedAnswers] = useState({});

//   const [isReviewingSolutions, setIsReviewingSolutions] = useState(false);

//   const saveQuestionState = (questionNum, data) => {
//     setSavedAnswers((prev) => ({
//       ...prev,
//       [questionNum]: data,
//     }));
//   };

//   const goToNextQuestion = () => {
//     if (showEndPage) {
//       if (question < 9) {
//         setQuestion((prev) => prev + 1);
//       } else {
//         setShowEndPage(true);
//       }
//       return;
//     }

//     setQuestion((prev) => prev + 1);
//   };

//   const goToPrevQuestion = () => {
//     if (!isExamCompleted) return;
//     if (question > 1) {
//       setQuestion((prev) => prev - 1);
//     }
//   };

//   const toFinal = (points) => {
//     const finalScore = isExamCompleted ? totalPoints : totalPoints + (points || 0);
//     if (!isExamCompleted) {
//       setTotalPoints(finalScore);
//       setIsExamCompleted(true);
//     }
//     setShowEndPage(true);
//     if (onToEnd) {
//       onToEnd(finalScore);
//     }
//   };

//   const handleReviewAnswers = () => {
//     setIsReviewingSolutions(false);
//     setShowEndPage(false);
//     setQuestion(1);
//   };

//   const handleReviewSolutions = () => {
//     setIsReviewingSolutions(true);
//     setShowEndPage(false);
//     setQuestion(1);
//   };

//   const handleRestart = () => {
//     setQuestion(1);
//     setTotalPoints(0);
//     setIsExamCompleted(false);
//     setIsReviewingSolutions(false);
//     setShowEndPage(false);
//     setSavedAnswers({});
//   };

//   const addPoints = (points) => {
//     if (!isExamCompleted && !isReviewingSolutions) {
//       setTotalPoints((prev) => prev + points);
//     }
//   };

//   const getQuestionProps = (questionNum) => ({
//     onPointsUpdated: addPoints,
//     onNextQuestion: questionNum === 9 ? toFinal : goToNextQuestion,
//     canGoPrev: (isExamCompleted || isReviewingSolutions) && question > 1,
//     onPrevQuestion: goToPrevQuestion,
//     savedState: savedAnswers[questionNum] || null,
//     onSaveState: (data) => saveQuestionState(questionNum, data),
//     nextLabel: questionNum === 9 ? "לסיום" : "המשך",
//     showCorrectSolutions: isReviewingSolutions,
//   });


//   return (
//     <ExamLayout roleClass="role-driver">
//       <div className="driver-screen">
//         {showEndPage ? (
//           <EndPage
//             score={totalPoints}
//             onRestart={handleRestart}
//             onReviewAnswers={handleReviewAnswers}
//             onReviewSolutions={handleReviewSolutions}
//           />
//         ) : (
//           <>
//             {question === 1 && (
//               <OpenQuestion
//                 key={1}
//                 questionData={textDriverData.openQuestions[0]}
//                 {...getQuestionProps(1)}
//               />
//             )}

//             {question === 2 && (
//               <SelectMultiple
//                 key={2}
//                 questionData={textDriverData.selectMultiple[0]}
//                 {...getQuestionProps(2)}
//               />
//             )}

//             {question === 3 && (
//               <AmericanQuestion
//                 key={3}
//                 questionData={textDriverData.american[0]}
//                 {...getQuestionProps(3)}
//               />
//             )}

//             {question === 4 && (
//               <AmericanQuestion
//                 key={4}
//                 questionData={textDriverData.american[1]}
//                 {...getQuestionProps(4)}
//               />
//             )}

//             {question === 5 && (
//               <SequenceOperations
//                 key={5}
//                 questionData={textDriverData.SequenceOperations[0]}
//                 {...getQuestionProps(5)}
//               />
//             )}

//             {question === 6 && (
//               <AmericanQuestion
//                 key={6}
//                 questionData={textDriverData.american[2]}
//                 {...getQuestionProps(6)}
//               />
//             )}

//             {question === 7 && (
//               <OpenQuestion
//                 key={7}
//                 questionData={textDriverData.openQuestions[1]}
//                 {...getQuestionProps(7)}
//               />
//             )}

//             {question === 8 && (
//               <AmericanQuestion
//                 key={8}
//                 questionData={textDriverData.american[3]}
//                 {...getQuestionProps(8)}
//               />
//             )}

//             {question === 9 && (
//               <OpenQuestion
//                 key={9}
//                 questionData={textDriverData.openQuestions[2]}
//                 {...getQuestionProps(9)}
//               />
//             )}
//           </>
//         )}
//       </div>
//     </ExamLayout>
//   );
// }



import React, { useState } from "react";
import textDriverData from "/textDriver.json";
import AmericanQuestion from "../AmericanQuestion/AmericanQuestion.jsx";
import OpenQuestion from "../OpenQuestion/OpenQuestion.jsx";
import SelectMultiple from "../SelectMultiple/SelectMultiple.jsx";
import SequenceOperations from "../SequenceOperations/SequenceOperations.jsx";
import EndPage from "../EndPage/EndPage.jsx";
import ExamLayout from "../ExamLayout/ExamLayout.jsx";

export default function DriverPage({ onToEnd }) {
  // מעקב אחרי מספר השאלה הנוכחית (1 עד 9)
  const [question, setQuestion] = useState(1);
  const [totalPoints, setTotalPoints] = useState(0);
  const [isExamCompleted, setIsExamCompleted] = useState(false);
  const [isReviewingSolutions, setIsReviewingSolutions] = useState(false);
  const [showEndPage, setShowEndPage] = useState(false);
  const [savedAnswers, setSavedAnswers] = useState({});

  const saveQuestionState = (questionNum, data) => {
    setSavedAnswers((prev) => ({
      ...prev,
      [questionNum]: data,
    }));
  };

  const goToNextQuestion = () => {
    if (showEndPage) {
      if (question < 9) {
        setQuestion((prev) => prev + 1);
      } else {
        setShowEndPage(true);
      }
      return;
    }

    setQuestion((prev) => prev + 1);
  };

  const goToPrevQuestion = () => {
    if (!isExamCompleted && !isReviewingSolutions) return;
    if (question > 1) {
      setQuestion((prev) => prev - 1);
    }
  };

  const addPoints = (points) => {
    if (!isExamCompleted && !isReviewingSolutions) {
      setTotalPoints((prev) => prev + points);
    }
  };

  const toFinal = (points) => {
    if (isReviewingSolutions) {
      setIsReviewingSolutions(false);
      setShowEndPage(true);
      return;
    }

    const finalScore = isExamCompleted ? totalPoints : totalPoints + (points || 0);
    if (!isExamCompleted) {
      setTotalPoints(finalScore);
      setIsExamCompleted(true);
    }
    setShowEndPage(true);
    if (onToEnd) {
      onToEnd(finalScore);
    }
  };

  const handleReviewAnswers = () => {
    setIsReviewingSolutions(false);
    setShowEndPage(false);
    setQuestion(1);
  };

  const handleReviewSolutions = () => {
    setIsReviewingSolutions(true);
    setShowEndPage(false);
    setQuestion(1);
  };

  const handleRestart = () => {
    setQuestion(1);
    setTotalPoints(0);
    setIsExamCompleted(false);
    setIsReviewingSolutions(false);
    setShowEndPage(false);
    setSavedAnswers({});
  };

  const getQuestionProps = (questionNum) => ({
    onPointsUpdated: addPoints,
    onNextQuestion: questionNum === 9 ? toFinal : goToNextQuestion,
    canGoPrev: (isExamCompleted || isReviewingSolutions) && question > 1,
    onPrevQuestion: goToPrevQuestion,
    savedState: savedAnswers[questionNum] || null,
    onSaveState: (data) => saveQuestionState(questionNum, data),
    nextLabel: questionNum === 9 ? "לסיום" : "המשך",
    showCorrectSolutions: isReviewingSolutions,
  });

  return (
    <ExamLayout roleClass="role-driver">
      <div className="driver-screen">
        {showEndPage ? (
          <EndPage
            score={totalPoints}
            onRestart={handleRestart}
            onReviewAnswers={handleReviewAnswers}
            onReviewSolutions={handleReviewSolutions}
          />
        ) : (
          <>
            {question === 1 && (
              <OpenQuestion
                key={`q1-sol-${isReviewingSolutions}`}
                questionData={textDriverData.openQuestions[0]}
                {...getQuestionProps(1)}
              />
            )}

            {question === 2 && (
              <SelectMultiple
                key={`q2-sol-${isReviewingSolutions}`}
                questionData={textDriverData.selectMultiple[0]}
                {...getQuestionProps(2)}
              />
            )}

            {question === 3 && (
              <AmericanQuestion
                key={`q3-sol-${isReviewingSolutions}`}
                questionData={textDriverData.american[0]}
                {...getQuestionProps(3)}
              />
            )}

            {question === 4 && (
              <AmericanQuestion
                key={`q4-sol-${isReviewingSolutions}`}
                questionData={textDriverData.american[1]}
                {...getQuestionProps(4)}
              />
            )}

            {question === 5 && (
              <SequenceOperations
                key={`q5-sol-${isReviewingSolutions}`}
                questionData={textDriverData.SequenceOperations[0]}
                {...getQuestionProps(5)}
              />
            )}

            {question === 6 && (
              <AmericanQuestion
                key={`q6-sol-${isReviewingSolutions}`}
                questionData={textDriverData.american[2]}
                {...getQuestionProps(6)}
              />
            )}

            {question === 7 && (
              <OpenQuestion
                key={`q7-sol-${isReviewingSolutions}`}
                questionData={textDriverData.openQuestions[1]}
                {...getQuestionProps(7)}
              />
            )}

            {question === 8 && (
              <AmericanQuestion
                key={`q8-sol-${isReviewingSolutions}`}
                questionData={textDriverData.american[3]}
                {...getQuestionProps(8)}
              />
            )}

            {question === 9 && (
              <OpenQuestion
                key={`q9-sol-${isReviewingSolutions}`}
                questionData={textDriverData.openQuestions[2]}
                {...getQuestionProps(9)}
              />
            )}
          </>
        )}
      </div>
    </ExamLayout>
  );
}