import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { QuizAnswer, QuizResult, calculateResult } from './quiz-new-logic';

interface QuizState {
  currentQuestion: number;
  answers: QuizAnswer[];
  result: QuizResult | null;
  isComplete: boolean;
}

type QuizAction =
  | { type: 'SET_ANSWER'; questionId: number; score: number }
  | { type: 'NEXT_QUESTION' }
  | { type: 'PREV_QUESTION' }
  | { type: 'COMPLETE_QUIZ' }
  | { type: 'RESET_QUIZ' };

const initialState: QuizState = {
  currentQuestion: 1,
  answers: [],
  result: null,
  isComplete: false,
};

function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'SET_ANSWER': {
      const existingAnswerIndex = state.answers.findIndex((a) => a.questionId === action.questionId);
      let newAnswers = [...state.answers];

      if (existingAnswerIndex >= 0) {
        newAnswers[existingAnswerIndex] = { questionId: action.questionId, score: action.score };
      } else {
        newAnswers.push({ questionId: action.questionId, score: action.score });
      }

      return {
        ...state,
        answers: newAnswers,
      };
    }

    case 'NEXT_QUESTION': {
      if (state.currentQuestion < 30) {
        return {
          ...state,
          currentQuestion: state.currentQuestion + 1,
        };
      }
      return state;
    }

    case 'PREV_QUESTION': {
      if (state.currentQuestion > 1) {
        return {
          ...state,
          currentQuestion: state.currentQuestion - 1,
        };
      }
      return state;
    }

    case 'COMPLETE_QUIZ': {
      const result = calculateResult(state.answers);
      return {
        ...state,
        result,
        isComplete: true,
      };
    }

    case 'RESET_QUIZ': {
      return initialState;
    }

    default:
      return state;
  }
}

interface QuizContextType {
  state: QuizState;
  setAnswer: (questionId: number, score: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  completeQuiz: () => void;
  resetQuiz: () => void;
  getCurrentAnswer: (questionId: number) => number | null;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  const setAnswer = (questionId: number, score: number) => {
    dispatch({ type: 'SET_ANSWER', questionId, score });
  };

  const nextQuestion = () => {
    dispatch({ type: 'NEXT_QUESTION' });
  };

  const prevQuestion = () => {
    dispatch({ type: 'PREV_QUESTION' });
  };

  const completeQuiz = () => {
    dispatch({ type: 'COMPLETE_QUIZ' });
  };

  const resetQuiz = () => {
    dispatch({ type: 'RESET_QUIZ' });
  };

  const getCurrentAnswer = (questionId: number): number | null => {
    const answer = state.answers.find((a) => a.questionId === questionId);
    return answer ? answer.score : null;
  };

  return (
    <QuizContext.Provider
      value={{
        state,
        setAnswer,
        nextQuestion,
        prevQuestion,
        completeQuiz,
        resetQuiz,
        getCurrentAnswer,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
}
