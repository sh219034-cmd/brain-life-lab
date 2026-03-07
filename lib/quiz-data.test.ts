import { describe, it, expect } from "vitest";
import {
  calculateScores,
  generateResult,
  createInitialScores,
  QUESTIONS,
} from "./quiz-data";

describe("Quiz Data Logic", () => {
  describe("createInitialScores", () => {
    it("should create initial scores with all values set to 0", () => {
      const scores = createInitialScores();
      expect(scores.ADHD_1).toBe(0);
      expect(scores.ADHD_2).toBe(0);
      expect(scores.ADHD_3).toBe(0);
      expect(scores.ADHD_4).toBe(0);
      expect(scores.ADHD_5).toBe(0);
      expect(scores.E).toBe(0);
      expect(scores.I).toBe(0);
      expect(scores.N).toBe(0);
      expect(scores.S).toBe(0);
      expect(scores.T).toBe(0);
      expect(scores.F).toBe(0);
      expect(scores.J).toBe(0);
      expect(scores.P).toBe(0);
    });
  });

  describe("calculateScores", () => {
    it("should calculate scores from answers", () => {
      const answers = new Array(24).fill(2); // All answers are 2 (まあまああてはまる)
      const scores = calculateScores(answers);

      expect(scores.ADHD_1).toBeGreaterThan(0);
      expect(scores.ADHD_2).toBeGreaterThan(0);
      expect(scores.ADHD_3).toBeGreaterThan(0);
      expect(scores.ADHD_4).toBeGreaterThan(0);
      expect(scores.ADHD_5).toBeGreaterThan(0);
    });

    it("should handle null answers as 0", () => {
      const answers = new Array(24).fill(null);
      const scores = calculateScores(answers);

      expect(scores.ADHD_1).toBe(0);
      // When answer is null (0), opposite axis gets (3 - 0) = 3 points for each question
      expect(scores.I).toBeGreaterThan(0);
    });

    it("should accumulate ADHD scores correctly", () => {
      const answers = new Array(24).fill(null);
      answers[0] = 3; // ADHD_1, axis P
      answers[1] = 3; // ADHD_4, axis P
      const scores = calculateScores(answers);

      expect(scores.ADHD_1).toBe(3);
      expect(scores.ADHD_4).toBe(3);
    });
  });

  describe("generateResult", () => {
    it("should generate a result with ADHD type and MBTI", () => {
      const answers = new Array(24).fill(2);
      const scores = calculateScores(answers);
      const result = generateResult(scores);

      expect(result.adhdType).toBeDefined();
      expect(result.adhdDesc).toBeDefined();
      expect(result.mbti).toMatch(/^[EI][NS][TF][JP]$/);
      expect(result.oneLiner).toContain("脳タイプ");
    });

    it("should identify the highest ADHD type", () => {
      const answers = new Array(24).fill(null);
      // Set high scores for ADHD_1
      answers[0] = 3; // ADHD_1
      answers[9] = 3; // ADHD_1
      answers[20] = 3; // ADHD_1
      answers[22] = 3; // ADHD_1

      const scores = calculateScores(answers);
      const result = generateResult(scores);

      expect(result.adhdType).toBe("過集中クリエイター型");
    });

    it("should generate correct MBTI based on scores", () => {
      const answers = new Array(24).fill(null);
      // Set high scores for E (extrovert)
      answers[4] = 3; // E/I axis, E
      answers[9] = 3; // ADHD_1, E

      const scores = calculateScores(answers);
      const result = generateResult(scores);

      expect(result.mbti[0]).toBe("E");
    });

    it("should have 24 questions", () => {
      expect(QUESTIONS.length).toBe(24);
    });

    it("should have all questions with required fields", () => {
      QUESTIONS.forEach((q) => {
        expect(q.q).toBeDefined();
        expect(q.type).toBeDefined();
        expect(q.axis).toBeDefined();
      });
    });
  });
});
