// import React, { useState } from "react";
// import textLoaderData from "/textLoader.json";
// import AmericanQuestion from "../AmericanQuestion/AmericanQuestion.jsx";
// import OpenQuestion from "../OpenQuestion/OpenQuestion.jsx";
// import SelectMultiple from "../SelectMultiple/SelectMultiple.jsx";
// import SequenceOperations from "../SequenceOperations/SequenceOperations.jsx";
// import SortableQuestion from "../sortable/sortable.jsx";
// import EndPage from "../EndPage/EndPage.jsx";
// import ExamLayout from "../ExamLayout/ExamLayout.jsx";

// export default function LoaderPage({ onToEnd }) {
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
//     <ExamLayout roleClass="role-loader">
//       <div className="loader-screen">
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
//                 questionData={textLoaderData.openQuestions[0]}
//                 {...getQuestionProps(1)}
//               />
//             )}

//             {/* שאלה 2: שאלה אמריקאית (נהג פצוע - תפקיד הטען) */}
//             {question === 2 && (
//               <AmericanQuestion
//                 key={2}
//                 questionData={textLoaderData.american[0]}
//                 {...getQuestionProps(2)}
//               />
//             )}

//             {/* שאלה 3: סדר פעולות (כיבוי שריפה בתא מנוע) */}
//             {question === 3 && (
//               <SequenceOperations
//                 key={3}
//                 questionData={textLoaderData.SequenceOperations[0]}
//                 {...getQuestionProps(3)}
//               />
//             )}

//             {/* שאלה 4: שאלה אמריקאית (הכרזה על חבר צוות / שריפה בטנק) */}
//             {question === 4 && (
//               <AmericanQuestion
//                 key={4}
//                 questionData={textLoaderData.american[1]}
//                 {...getQuestionProps(4)}
//               />
//             )}

//             {/* שאלה 5: שאלת רב-בחירה (עקרונות מנחים לתרגולות) */}
//             {question === 5 && (
//               <SelectMultiple
//                 key={5}
//                 questionData={textLoaderData.selectMultiple[0]}
//                 {...getQuestionProps(5)}
//               />
//             )}

//             {/* שאלה 6: סידור שלבים (סדר פעולות הטען בתרגולת תותחן פצוע) */}
//             {question === 6 && (
//               <SortableQuestion
//                 key={6}
//                 questionData={textLoaderData.sortable[0]}
//                 {...getQuestionProps(6)}
//               />
//             )}

//             {/* שאלה 7: שאלה אמריקאית (מפקד פצוע - תפקיד הטען) */}
//             {question === 7 && (
//               <AmericanQuestion
//                 key={7}
//                 questionData={textLoaderData.american[2]}
//                 {...getQuestionProps(7)}
//               />
//             )}

//             {/* שאלה 8: שאלה אמריקאית (משולבת מפקד פצוע ושריפה בצריח) */}
//             {question === 8 && (
//               <AmericanQuestion
//                 key={8}
//                 questionData={textLoaderData.american[3]}
//                 {...getQuestionProps(8)}
//               />
//             )}

//             {/* שאלה 9: שאלת רב-בחירה (פעולות הטען לפני פריקה מהטנק) */}
//             {question === 9 && (
//               <SelectMultiple
//                 key={9}
//                 questionData={textLoaderData.selectMultiple[1]}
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
import textLoaderData from "/textLoader.json";
import AmericanQuestion from "../AmericanQuestion/AmericanQuestion.jsx";
import OpenQuestion from "../OpenQuestion/OpenQuestion.jsx";
import SelectMultiple from "../SelectMultiple/SelectMultiple.jsx";
import SequenceOperations from "../SequenceOperations/SequenceOperations.jsx";
import SortableQuestion from "../Sortable/sortable.jsx";
import EndPage from "../EndPage/EndPage.jsx";
import ExamLayout from "../ExamLayout/ExamLayout.jsx";

export default function LoaderPage({ onToEnd }) {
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
    <ExamLayout roleClass="role-loader">
      <div className="loader-screen">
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
                questionData={textLoaderData.openQuestions[0]}
                {...getQuestionProps(1)}
              />
            )}

            {/* שאלה 2: שאלה אמריקאית (נהג פצוע - תפקיד הטען) */}
            {question === 2 && (
              <AmericanQuestion
                key={`q2-sol-${isReviewingSolutions}`}
                questionData={textLoaderData.american[0]}
                {...getQuestionProps(2)}
              />
            )}

            {/* שאלה 3: סדר פעולות (כיבוי שריפה בתא מנוע) */}
            {question === 3 && (
              <SequenceOperations
                key={`q3-sol-${isReviewingSolutions}`}
                questionData={textLoaderData.SequenceOperations[0]}
                {...getQuestionProps(3)}
              />
            )}

            {/* שאלה 4: שאלה אמריקאית (הכרזה על חבר צוות / שריפה בטנק) */}
            {question === 4 && (
              <AmericanQuestion
                key={`q4-sol-${isReviewingSolutions}`}
                questionData={textLoaderData.american[1]}
                {...getQuestionProps(4)}
              />
            )}

            {/* שאלה 5: שאלת רב-בחירה (עקרונות מנחים לתרגולות) */}
            {question === 5 && (
              <SelectMultiple
                key={`q5-sol-${isReviewingSolutions}`}
                questionData={textLoaderData.selectMultiple[0]}
                {...getQuestionProps(5)}
              />
            )}

            {/* שאלה 6: סידור שלבים (סדר פעולות הטען בתרגולת תותחן פצוע) */}
            {question === 6 && (
              <SortableQuestion
                key={`q6-sol-${isReviewingSolutions}`}
                questionData={textLoaderData.sortable[0]}
                {...getQuestionProps(6)}
              />
            )}

            {/* שאלה 7: שאלה אמריקאית (מפקד פצוע - תפקיד הטען) */}
            {question === 7 && (
              <AmericanQuestion
                key={`q7-sol-${isReviewingSolutions}`}
                questionData={textLoaderData.american[2]}
                {...getQuestionProps(7)}
              />
            )}

            {/* שאלה 8: שאלה אמריקאית (משולבת מפקד פצוע ושריפה בצריח) */}
            {question === 8 && (
              <AmericanQuestion
                key={`q8-sol-${isReviewingSolutions}`}
                questionData={textLoaderData.american[3]}
                {...getQuestionProps(8)}
              />
            )}

            {/* שאלה 9: שאלת רב-בחירה (פעולות הטען לפני פריקה מהטנק) */}
            {question === 9 && (
              <SelectMultiple
                key={`q9-sol-${isReviewingSolutions}`}
                questionData={textLoaderData.selectMultiple[1]}
                {...getQuestionProps(9)}
              />
            )}
          </>
        )}
      </div>
    </ExamLayout>
  );
}
