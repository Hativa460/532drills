// import React, { useState } from "react";
// import textGunnerData from "/textGunner.json";
// import AmericanQuestion from "../AmericanQuestion/AmericanQuestion.jsx";
// import OpenQuestion from "../OpenQuestion/OpenQuestion.jsx";
// import SelectMultiple from "../SelectMultiple/SelectMultiple.jsx";
// import EndPage from "../EndPage/EndPage.jsx";
// import ExamLayout from "../ExamLayout/ExamLayout.jsx";

// export default function GunnerPage({ onToEnd }) {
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
//     onPointsUpdated: addPoints,
//     onNextQuestion: questionNum === 9 ? toFinal : goToNextQuestion,
//     canGoPrev: isExamCompleted && question > 1,
//     onPrevQuestion: goToPrevQuestion,
//     savedState: savedAnswers[questionNum] || null,
//     onSaveState: (data) => saveQuestionState(questionNum, data),
//     nextLabel: questionNum === 9 ? "לסיום" : "המשך",
//   });

//   return (
//     <ExamLayout roleClass="role-gunner">
//       <div className="gunner-screen">
//         {showEndPage ? (
//           <EndPage
//             score={totalPoints}
//             onRestart={handleRestart}
//             onReviewAnswers={handleReviewAnswers}
//           />
//         ) : (
//           <>
//             {/* שאלה 1: שאלה פתוחה (מהי תרגולת?) */}
//             {question === 1 && (
//               <OpenQuestion
//                 key={1}
//                 questionData={textGunnerData.openQuestions[0]}
//                 {...getQuestionProps(1)}
//               />
//             )}

//             {/* שאלה 2: שאלת רב-בחירה (עקרונות מנחים) */}
//             {question === 2 && (
//               <SelectMultiple
//                 key={2}
//                 questionData={textGunnerData.selectMultiple[0]}
//                 {...getQuestionProps(2)}
//               />
//             )}

//             {/* שאלה 3: שאלה אמריקאית (איזה שעה בצידוד...) */}
//             {question === 3 && (
//               <AmericanQuestion
//                 key={3}
//                 questionData={textGunnerData.american[0]}
//                 {...getQuestionProps(3)}
//               />
//             )}

//             {/* שאלה 4: שאלה אמריקאית (צוות פינוי לאחור) */}
//             {question === 4 && (
//               <AmericanQuestion
//                 key={4}
//                 questionData={textGunnerData.american[1]}
//                 {...getQuestionProps(4)}
//               />
//             )}

//             {/* שאלה 5: שאלה פתוחה (מפקד פצוע - תפקיד התותחן) */}
//             {question === 5 && (
//               <OpenQuestion
//                 key={5}
//                 questionData={textGunnerData.openQuestions[1]}
//                 {...getQuestionProps(5)}
//               />
//             )}

//             {/* שאלה 6: שאלה אמריקאית (נהג פצוע) */}
//             {question === 6 && (
//               <AmericanQuestion
//                 key={6}
//                 questionData={textGunnerData.american[2]}
//                 {...getQuestionProps(6)}
//               />
//             )}

//             {/* שאלה 7: שאלה פתוחה (פגיעה במכלי סולר) */}
//             {question === 7 && (
//               <OpenQuestion
//                 key={7}
//                 questionData={textGunnerData.openQuestions[2]}
//                 {...getQuestionProps(7)}
//               />
//             )}

//             {/* שאלה 8: שאלה פתוחה (שריפה בתא מנוע - צידוד 9 או 3) */}
//             {question === 8 && (
//               <OpenQuestion
//                 key={8}
//                 questionData={textGunnerData.openQuestions[3]}
//                 {...getQuestionProps(8)}
//               />
//             )}

//             {/* שאלה 9: שאלה אמריקאית (משולבת מפקד פצוע ושריפה) */}
//             {question === 9 && (
//               <AmericanQuestion
//                 key={9}
//                 questionData={textGunnerData.american[3]}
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
import textGunnerData from "/textGunner.json";
import AmericanQuestion from "../AmericanQuestion/AmericanQuestion.jsx";
import OpenQuestion from "../OpenQuestion/OpenQuestion.jsx";
import SelectMultiple from "../SelectMultiple/SelectMultiple.jsx";
import EndPage from "../EndPage/EndPage.jsx";
import ExamLayout from "../ExamLayout/ExamLayout.jsx";

export default function GunnerPage({ onToEnd }) {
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
    <ExamLayout roleClass="role-gunner">
      <div className="gunner-screen">
        {showEndPage ? (
          <EndPage
            score={totalPoints}
            onRestart={handleRestart}
            onReviewAnswers={handleReviewAnswers}
            onReviewSolutions={handleReviewSolutions}
          />
        ) : (
          <>
            {/* שאלה 1: שאלה פתוחה (מהי תרגולת?) */}
            {question === 1 && (
              <OpenQuestion
                key={`q1-sol-${isReviewingSolutions}`}
                questionData={textGunnerData.openQuestions[0]}
                {...getQuestionProps(1)}
              />
            )}

            {/* שאלה 2: שאלת רב-בחירה (עקרונות מנחים) */}
            {question === 2 && (
              <SelectMultiple
                key={`q2-sol-${isReviewingSolutions}`}
                questionData={textGunnerData.selectMultiple[0]}
                {...getQuestionProps(2)}
              />
            )}

            {/* שאלה 3: שאלה אמריקאית (איזה שעה בצידוד...) */}
            {question === 3 && (
              <AmericanQuestion
                key={`q3-sol-${isReviewingSolutions}`}
                questionData={textGunnerData.american[0]}
                {...getQuestionProps(3)}
              />
            )}

            {/* שאלה 4: שאלה אמריקאית (צוות פינוי לאחור) */}
            {question === 4 && (
              <AmericanQuestion
                key={`q4-sol-${isReviewingSolutions}`}
                questionData={textGunnerData.american[1]}
                {...getQuestionProps(4)}
              />
            )}

            {/* שאלה 5: שאלה פתוחה (מפקד פצוע - תפקיד התותחן) */}
            {question === 5 && (
              <OpenQuestion
                key={`q5-sol-${isReviewingSolutions}`}
                questionData={textGunnerData.openQuestions[1]}
                {...getQuestionProps(5)}
              />
            )}

            {/* שאלה 6: שאלה אמריקאית (נהג פצוע) */}
            {question === 6 && (
              <AmericanQuestion
                key={`q6-sol-${isReviewingSolutions}`}
                questionData={textGunnerData.american[2]}
                {...getQuestionProps(6)}
              />
            )}

            {/* שאלה 7: שאלה פתוחה (פגיעה במכלי סולר) */}
            {question === 7 && (
              <OpenQuestion
                key={`q7-sol-${isReviewingSolutions}`}
                questionData={textGunnerData.openQuestions[2]}
                {...getQuestionProps(7)}
              />
            )}

            {/* שאלה 8: שאלה פתוחה (שריפה בתא מנוע - צידוד 9 או 3) */}
            {question === 8 && (
              <OpenQuestion
                key={`q8-sol-${isReviewingSolutions}`}
                questionData={textGunnerData.openQuestions[3]}
                {...getQuestionProps(8)}
              />
            )}

            {/* שאלה 9: שאלה אמריקאית (משולבת מפקד פצוע ושריפה) */}
            {question === 9 && (
              <AmericanQuestion
                key={`q9-sol-${isReviewingSolutions}`}
                questionData={textGunnerData.american[3]}
                {...getQuestionProps(9)}
              />
            )}
          </>
        )}
      </div>
    </ExamLayout>
  );
}
