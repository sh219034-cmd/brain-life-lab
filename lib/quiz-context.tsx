import React, { createContext, useContext, useReducer, ReactNode } from "react";
import { calculateScores, generateResult, QuizResult, mapTraitsToTypeId } from "./quiz-data-v2";

export interface QuizState {
  currentIndex: number;
  answers: (number | null)[];
  result: QuizResult | null;
  isQuizStarted: boolean;
}

type QuizAction =
  | { type: "START_QUIZ" }
  | { type: "SELECT_OPTION"; payload: number }
  | { type: "GO_BACK" }
  | { type: "SHOW_RESULT" }
  | { type: "RESET_QUIZ" };

interface QuizContextType {
  state: QuizState;
  dispatch: React.Dispatch<QuizAction>;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

const initialState: QuizState = {
  currentIndex: 0,
  answers: new Array(18).fill(null),
  result: null,
  isQuizStarted: false,
};

function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case "START_QUIZ":
      return {
        ...state,
        isQuizStarted: true,
        currentIndex: 0,
        answers: new Array(18).fill(null),
        result: null,
      };

    case "SELECT_OPTION": {
      const newAnswers = [...state.answers];
      newAnswers[state.currentIndex] = action.payload;

      // 最後の質問なら結果画面へ
      if (state.currentIndex === 17) {
        const scores = calculateScores(newAnswers);
        const quizResult = generateResult(scores);
        const typeId = mapTraitsToTypeId(quizResult);
        const result = {
          ...quizResult,
          typeId,
        } as any;
        return {
          ...state,
          answers: newAnswers,
          result,
        };
      }

      // 次の質問へ
      return {
        ...state,
        answers: newAnswers,
        currentIndex: state.currentIndex + 1,
      };
    }

    case "GO_BACK":
      if (state.currentIndex > 0) {
        return {
          ...state,
          currentIndex: state.currentIndex - 1,
        };
      }
      return state;

    case "SHOW_RESULT": {
      const scores = calculateScores(state.answers);
      const quizResult = generateResult(scores);
      const typeId = mapTraitsToTypeId(quizResult);
      const result = {
        ...quizResult,
        typeId,
      } as any;
      return {
        ...state,
        result,
      };
    }

    case "RESET_QUIZ":
      return initialState;

    default:
      return state;
  }
}

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  return (
    <QuizContext.Provider value={{ state, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("useQuiz must be used within QuizProvider");
  }
  return context;
}
