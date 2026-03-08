import { describe, it, expect } from "vitest";
import {
  calculateScores,
  generateResult,
  mapTraitsToTypeId,
  QUESTIONS,
  createInitialScores,
  TYPE_ID_TO_NAME,
} from "./quiz-data-v2";

describe("Quiz Data V2 - 脳タイプ12診断ロジック", () => {
  it("18問すべてが定義されていること", () => {
    expect(QUESTIONS.length).toBe(18);
  });

  it("各特性が3問ずつ定義されていること", () => {
    const traitCounts: Record<string, number> = {};
    QUESTIONS.forEach((q) => {
      traitCounts[q.trait] = (traitCounts[q.trait] || 0) + 1;
    });

    expect(Object.keys(traitCounts).length).toBe(6);
    Object.values(traitCounts).forEach((count) => {
      expect(count).toBe(3);
    });
  });

  it("初期スコアが正しく作成されること", () => {
    const scores = createInitialScores();
    expect(scores.ideation).toBe(0);
    expect(scores.deepFocus).toBe(0);
    expect(scores.impulse).toBe(0);
    expect(scores.deadline).toBe(0);
    expect(scores.empathy).toBe(0);
    expect(scores.reward).toBe(0);
  });

  it("スコア計算が正しく機能すること", () => {
    // 全質問に「5（とても当てはまる）」と回答
    const answers = new Array(18).fill(5);
    const scores = calculateScores(answers);

    // 各特性が15点（5×3）になるはず
    expect(scores.ideation).toBe(15);
    expect(scores.deepFocus).toBe(15);
    expect(scores.impulse).toBe(15);
    expect(scores.deadline).toBe(15);
    expect(scores.empathy).toBe(15);
    expect(scores.reward).toBe(15);
  });

  it("スコア計算で最小値が正しく計算されること", () => {
    // 全質問に「1（全く当てはまらない）」と回答
    const answers = new Array(18).fill(1);
    const scores = calculateScores(answers);

    // 各特性が3点（1×3）になるはず
    expect(scores.ideation).toBe(3);
    expect(scores.deepFocus).toBe(3);
    expect(scores.impulse).toBe(3);
    expect(scores.deadline).toBe(3);
    expect(scores.empathy).toBe(3);
    expect(scores.reward).toBe(3);
  });

  it("診断結果が正しく生成されること", () => {
    // 発想拡散が最高、深掘り集中が2番目
    const scores = createInitialScores();
    scores.ideation = 15;
    scores.deepFocus = 14;
    scores.impulse = 10;
    scores.deadline = 9;
    scores.empathy = 8;
    scores.reward = 7;

    const result = generateResult(scores);

    expect(result.primaryTrait).toBe("ideation");
    expect(result.secondaryTrait).toBe("deepFocus");
    expect(result.primaryScore).toBe(15);
    expect(result.secondaryScore).toBe(14);
  });

  it("タイプIDへのマッピングが正しく機能すること", () => {
    // 発想拡散が最高、深掘り集中が2番目 → 創造の泉脳（ID: 1）
    const scores = createInitialScores();
    scores.ideation = 15;
    scores.deepFocus = 14;
    scores.impulse = 10;
    scores.deadline = 9;
    scores.empathy = 8;
    scores.reward = 7;

    const result = generateResult(scores);
    const typeId = mapTraitsToTypeId(result);

    expect(typeId).toBe(1);
    expect(TYPE_ID_TO_NAME[typeId]).toBe("創造の泉脳");
  });

  it("すべての12タイプが定義されていること", () => {
    for (let i = 1; i <= 12; i++) {
      expect(TYPE_ID_TO_NAME[i]).toBeDefined();
      expect(typeof TYPE_ID_TO_NAME[i]).toBe("string");
    }
  });

  it("異なる特性の組み合わせで異なるタイプが返されること", () => {
    // テスト1: 発想拡散 > 深掘り集中 → 創造の泉脳（1）
    const scores1 = createInitialScores();
    scores1.ideation = 15;
    scores1.deepFocus = 14;
    const result1 = generateResult(scores1);
    const typeId1 = mapTraitsToTypeId(result1);

    // テスト2: 発想拡散 > 衝動行動 → 自由発想クリエイティブ脳（2）
    const scores2 = createInitialScores();
    scores2.ideation = 15;
    scores2.impulse = 14;
    const result2 = generateResult(scores2);
    const typeId2 = mapTraitsToTypeId(result2);

    expect(typeId1).not.toBe(typeId2);
    expect(typeId1).toBe(1);
    expect(typeId2).toBe(2);
  });
});
