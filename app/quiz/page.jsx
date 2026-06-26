"use client";

import { useState } from "react";
import { quiz } from "../data";

const Quize = () => {
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectAnswer, setSelectAnswer] = useState(null);
  const [result, setResult] = useState({
    score: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
  });

  const { questions } = quiz;
  const { correctAnswer } = questions[activeQuestion];
  const questionActive = questions[activeQuestion];

  const onSelectAnswer = (answer, index) => {
    setSelectAnswer(index);
  };

  const nextQuestion = () => {
    const selectedAnswer = questionActive.answers[selectAnswer];
    setResult((prev) => {
      if (correctAnswer === selectedAnswer) {
        return {
          ...prev,
          correctAnswers: prev.correctAnswers + 1,
          score: prev.score + 5,
        };
      } else {
        return { ...prev, wrongAnswers: prev.wrongAnswers + 1 };
      }
    });
    setSelectAnswer(null);
    if (questions.length - 1 === activeQuestion) {
      setActiveQuestion(0);
      setShowResult(true);
    } else {
      setActiveQuestion((prev) => prev + 1);
    }
  };

  const restartQuiz = () => {
    setActiveQuestion(0);
    setShowResult(false);
    setSelectAnswer(null);
    setResult({ score: 0, correctAnswers: 0, wrongAnswers: 0 });
  };

  const progress = ((activeQuestion + 1) / questions.length) * 100;

  return (
    <div className='min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-4'>
      <div className='w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden'>
        {showResult ? (
          <div className='p-8 text-center'>
            <div className='w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6'>
              <span className='text-4xl'>🏆</span>
            </div>
            <h2 className='text-2xl font-bold text-gray-800 mb-8'>
              نتیجه آزمون
            </h2>
            <div className='grid grid-cols-3 gap-4 mb-8'>
              <div className='bg-indigo-50 rounded-2xl p-4'>
                <p className='text-3xl font-bold text-indigo-600'>
                  {result.score}
                </p>
                <p className='text-sm text-gray-500 mt-1'>امتیاز</p>
              </div>
              <div className='bg-green-50 rounded-2xl p-4'>
                <p className='text-3xl font-bold text-green-500'>
                  {result.correctAnswers}
                </p>
                <p className='text-sm text-gray-500 mt-1'>درست</p>
              </div>
              <div className='bg-red-50 rounded-2xl p-4'>
                <p className='text-3xl font-bold text-red-400'>
                  {result.wrongAnswers}
                </p>
                <p className='text-sm text-gray-500 mt-1'>غلط</p>
              </div>
            </div>
            <button
              onClick={restartQuiz}
              className='w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl transition-colors duration-200'
            >
              شروع مجدد
            </button>
          </div>
        ) : (
          <>
            <div className='bg-indigo-600 px-8 pt-8 pb-6'>
              <div className='flex justify-between items-center mb-4'>
                <span className='text-indigo-200 text-sm'>
                  سوال {activeQuestion + 1} از {questions.length}
                </span>
              </div>
              <div className='w-full bg-white/20 rounded-full h-2'>
                <div
                  className='bg-white rounded-full h-2 transition-all duration-500'
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className='p-8'>
              <h3 className='text-xl font-bold text-gray-800 mb-6 leading-relaxed'>
                {questionActive.question}
              </h3>

              <ul className='space-y-3 mb-8'>
                {questionActive.answers.map((answer, index) => (
                  <li
                    key={index}
                    onClick={() => onSelectAnswer(answer, index)}
                    className={`flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 select-none
                      ${
                        selectAnswer === index
                          ? "border-indigo-500 bg-indigo-50 text-indigo-700 font-semibold"
                          : "border-gray-100 bg-gray-50 text-gray-700 hover:border-indigo-200 hover:bg-indigo-50/50"
                      }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0
                      ${
                        selectAnswer === index
                          ? "bg-indigo-500 text-white"
                          : "bg-white border-2 border-gray-200 text-gray-400"
                      }`}
                    >
                      {index + 1}
                    </span>
                    {answer}
                  </li>
                ))}
              </ul>

              <button
                onClick={nextQuestion}
                disabled={selectAnswer === null}
                className='w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl transition-colors duration-200'
              >
                {questions.length - 1 !== activeQuestion
                  ? "سوال بعدی ←"
                  : "مشاهده نتیجه"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Quize;
