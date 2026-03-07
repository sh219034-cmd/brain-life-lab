/**
 * ADHD診断 30問の質問
 * 6カテゴリ × 5問ずつ
 */

export interface Question {
  id: number;
  question: string;
  category: string; // hyperfocus, thoughtRunaway, energyFluctuation, executiveFunction, interpersonalStress, stimulusImpulse
}

export const QUESTIONS_30: Question[] = [
  // 過集中（1-5）
  {
    id: 1,
    question: "興味があることを見つけると、寝食を忘れて没頭してしまう",
    category: "hyperfocus",
  },
  {
    id: 2,
    question: "好きなことには集中できるが、興味のないことは極端に進まない",
    category: "hyperfocus",
  },
  {
    id: 3,
    question: "時間が経つのを忘れて、ついつい長時間やってしまう",
    category: "hyperfocus",
  },
  {
    id: 4,
    question: "一度ハマると、他のことが目に入らなくなる",
    category: "hyperfocus",
  },
  {
    id: 5,
    question: "創造的な作業や企画を考えるのは得意",
    category: "hyperfocus",
  },

  // 思考暴走（6-10）
  {
    id: 6,
    question: "頭の中で常に複数の考えが回り続けていて、静かにならない",
    category: "thoughtRunaway",
  },
  {
    id: 7,
    question: "夜、寝ようとしても色々なアイデアや不安が浮かんで眠れない",
    category: "thoughtRunaway",
  },
  {
    id: 8,
    question: "考えすぎて疲れてしまうことが多い",
    category: "thoughtRunaway",
  },
  {
    id: 9,
    question: "決断する時に、あれこれ考えすぎて時間がかかる",
    category: "thoughtRunaway",
  },
  {
    id: 10,
    question: "不安なことがあると、ずっと頭から離れない",
    category: "thoughtRunaway",
  },

  // エネルギー波（11-15）
  {
    id: 11,
    question: "数日単位で『やる気満々』と『燃え尽き』が交互にやってくる",
    category: "energyFluctuation",
  },
  {
    id: 12,
    question: "調子が良い日と悪い日の差が大きい",
    category: "energyFluctuation",
  },
  {
    id: 13,
    question: "疲れると完全に動けなくなる",
    category: "energyFluctuation",
  },
  {
    id: 14,
    question: "体調や気分に仕事のパフォーマンスが大きく左右される",
    category: "energyFluctuation",
  },
  {
    id: 15,
    question: "エネルギーが出ている時は爆発的な生産性がある",
    category: "energyFluctuation",
  },

  // 実行機能（16-20）
  {
    id: 16,
    question: "『今これをやらなきゃ』と思っているのに、どうしても体が動かない",
    category: "executiveFunction",
  },
  {
    id: 17,
    question: "やるべきことが山積みになると、フリーズして何もしなくなる",
    category: "executiveFunction",
  },
  {
    id: 18,
    question: "締め切りが迫ってこないと、本気が出せない",
    category: "executiveFunction",
  },
  {
    id: 19,
    question: "整理整頓や、物の置き場所を決めるのが苦手",
    category: "executiveFunction",
  },
  {
    id: 20,
    question: "細かい事務作業や、単調な繰り返し作業が非常に苦痛",
    category: "executiveFunction",
  },

  // 対人ストレス（21-25）
  {
    id: 21,
    question: "一度にたくさんの刺激（音、光、人の気配）があると、ひどく疲れてしまう",
    category: "interpersonalStress",
  },
  {
    id: 22,
    question: "人からどう思われているか、些細な言動で深読みして落ち込むことがある",
    category: "interpersonalStress",
  },
  {
    id: 23,
    question: "人間関係のストレスを受けやすい",
    category: "interpersonalStress",
  },
  {
    id: 24,
    question: "人に気を使いすぎて、疲れてしまう",
    category: "interpersonalStress",
  },
  {
    id: 25,
    question: "一人の時間がないと、エネルギーが回復しない",
    category: "interpersonalStress",
  },

  // 刺激衝動（26-30）
  {
    id: 26,
    question: "衝動的に新しい買い物をしたり、新しいプロジェクトを始めたくなる",
    category: "stimulusImpulse",
  },
  {
    id: 27,
    question: "刺激や新しいことを求める傾向がある",
    category: "stimulusImpulse",
  },
  {
    id: 28,
    question: "ルーティンが苦手で、飽きやすい",
    category: "stimulusImpulse",
  },
  {
    id: 29,
    question: "会話の中で、ついつい結論を急いだり、相手の言葉を遮ってしまう",
    category: "stimulusImpulse",
  },
  {
    id: 30,
    question: "新しいチャレンジに惹かれ、常に何か新しいことをしたいと思っている",
    category: "stimulusImpulse",
  },
];

/**
 * 回答選択肢
 */
export const ANSWER_OPTIONS = [
  { label: "全然当てはまらん", value: 1 },
  { label: "あんまり", value: 2 },
  { label: "普通", value: 3 },
  { label: "まあ分かる", value: 4 },
  { label: "めっちゃ分かる", value: 5 },
];

/**
 * 初期スコアを作成
 */
export function createInitialScores() {
  return {
    hyperfocus: 0,
    thoughtRunaway: 0,
    energyFluctuation: 0,
    executiveFunction: 0,
    interpersonalStress: 0,
    stimulusImpulse: 0,
  };
}

/**
 * 回答からスコアを計算
 */
export function calculateScores(answers: (number | null)[]) {
  const scores = createInitialScores();

  QUESTIONS_30.forEach((q, index) => {
    const score = answers[index] ?? 0;
    scores[q.category as keyof typeof scores] += score;
  });

  return scores;
}
