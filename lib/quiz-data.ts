/**
 * ADHD × MBTI 診断データと計算ロジック
 */

export interface Question {
  q: string;
  type: string;
  axis: string;
}

export interface ADHDType {
  name: string;
  desc: string;
}

export interface QuizScores {
  ADHD_1: number;
  ADHD_2: number;
  ADHD_3: number;
  ADHD_4: number;
  ADHD_5: number;
  E: number;
  I: number;
  N: number;
  S: number;
  T: number;
  F: number;
  J: number;
  P: number;
}

export interface QuizResult {
  adhdType: string;
  adhdTypeId: string; // "1"～"5"
  adhdDesc: string;
  mbti: string;
  oneLiner: string;
}

// 24問の質問
export const QUESTIONS: Question[] = [
  { q: "興味があることを見つけると、寝食を忘れて没頭してしまうことがある", type: "ADHD_1", axis: "P" },
  { q: "細かい事務作業や、単調な繰り返し作業が非常に苦痛だ", type: "ADHD_4", axis: "P" },
  { q: "頭の中で常に複数の考えが回り続けていて、静かにならない", type: "ADHD_2", axis: "N" },
  { q: "『今これをやらなきゃ』と思っているのに、どうしても体が動かない", type: "ADHD_4", axis: "P" },
  { q: "初対面の人と話すのは、エネルギーを使うが楽しい方だ", type: "E/I", axis: "E" },
  { q: "理論やデータよりも、自分の直感やひらめきを信じて動くことが多い", type: "N/S", axis: "N" },
  { q: "誰かが困っていると、論理的な解決策より先に感情的な共感がくる", type: "T/F", axis: "F" },
  { q: "予定はきっちり決めるより、その時の気分で柔軟に変えたい", type: "J/P", axis: "P" },
  { q: "一度にたくさんの刺激（音、光、人の気配）があると、ひどく疲れてしまう", type: "ADHD_5", axis: "I" },
  { q: "衝動的に新しい買い物をしたり、新しいプロジェクトを始めたくなる", type: "ADHD_1", axis: "E" },
  { q: "物事の全体像を捉えるのは得意だが、細部の詰めを忘れがちだ", type: "N/S", axis: "N" },
  { q: "人からどう思われているか、些細な言動で深読みして落ち込むことがある", type: "ADHD_5", axis: "F" },
  { q: "決断する時は、納得感よりも『客観的な正解』を重視したい", type: "T/F", axis: "T" },
  { q: "締め切りが迫ってこないと、本気が出せない", type: "ADHD_3", axis: "P" },
  { q: "数日単位で『やる気満々』と『燃え尽き』が交互にやってくる", type: "ADHD_3", axis: "P" },
  { q: "整理整頓や、物の置き場所を決めるのが苦手だ", type: "ADHD_4", axis: "P" },
  { q: "一人の時間がないと、エネルギーが回復しない", type: "E/I", axis: "I" },
  { q: "具体的な事実よりも、将来の可能性や裏にある意味に惹かれる", type: "N/S", axis: "N" },
  { q: "論理的に正論を言われると、たとえ正しくても反発したくなる", type: "T/F", axis: "F" },
  { q: "ルールやマニュアル通りにやるのが息苦しく感じる", type: "J/P", axis: "P" },
  { q: "集中しすぎて、周りの声が全く聞こえなくなることがある", type: "ADHD_1", axis: "N" },
  { q: "夜、寝ようとしても色々なアイデアや不安が浮かんで眠れない", type: "ADHD_2", axis: "N" },
  { q: "会話の中で、ついつい結論を急いだり、相手の言葉を遮ってしまう", type: "ADHD_1", axis: "E" },
  { q: "やるべきことが山積みになると、フリーズして何もしなくなる", type: "ADHD_4", axis: "P" },
];

// ADHD 5タイプの説明
export const ADHD_TYPES: Record<string, ADHDType> = {
  "1": {
    name: "過集中クリエイター型",
    desc: "好きなことには爆発的に集中するが、興味がないことは極端に進まない。発想力や創造性は高いが、安定運用が苦手なタイプです。",
  },
  "2": {
    name: "思考暴走型",
    desc: "頭の中で常に情報処理が走っており、考えすぎて疲れやすい。不安、反芻、睡眠の質低下、決断疲れが出やすいタイプです。",
  },
  "3": {
    name: "エネルギー乱高下型",
    desc: "やれる時とやれない時の差が大きく、継続が難しい。短期的な爆発力はあるが、生活の安定に工夫が必要なタイプです。",
  },
  "4": {
    name: "実行機能欠損型",
    desc: "やるべきことは分かっているのに着手できない。整理、優先順位、段取り、習慣化が大きな課題になりやすいタイプです。",
  },
  "5": {
    name: "対人ストレス型",
    desc: "人間関係や空気読みでエネルギーを消耗しやすい。他人の反応に敏感で、自己否定に陥りやすい繊細な脳の持ち主です。",
  },
};

// MBTI コピーテンプレート
const MBTI_COPIES = {
  E: "外向的なエネルギーを持つ",
  I: "内省深く静かな情熱を持つ",
  N: "直感と可能性を信じる",
  S: "現実を丁寧に見つめる",
  T: "論理と客観性を重視する",
  F: "感情と共感を大切にする",
  J: "計画と秩序を好む",
  P: "柔軟性と即興性を好む",
};

/**
 * 初期スコアオブジェクトを作成
 */
export function createInitialScores(): QuizScores {
  return {
    ADHD_1: 0,
    ADHD_2: 0,
    ADHD_3: 0,
    ADHD_4: 0,
    ADHD_5: 0,
    E: 0,
    I: 0,
    N: 0,
    S: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0,
  };
}

/**
 * ユーザーの回答からスコアを計算
 * @param answers 各質問への回答スコア（0-3）
 * @returns 計算されたスコア
 */
export function calculateScores(answers: (number | null)[]): QuizScores {
  const scores = createInitialScores();

  QUESTIONS.forEach((q, i) => {
    const score = answers[i] ?? 0;

    // ADHD スコアの加算
    if (typeof q.type === "string" && q.type.startsWith("ADHD_")) {
      scores[q.type as keyof QuizScores] += score;
    }

    // MBTI スコアの加算
    if (q.axis) {
      const opposites: Record<string, string> = {
        E: "I",
        I: "E",
        N: "S",
        S: "N",
        T: "F",
        F: "T",
        J: "P",
        P: "J",
      };

      if (score >= 2) {
        scores[q.axis as keyof QuizScores] += score;
      } else {
        scores[opposites[q.axis] as keyof QuizScores] += 3 - score;
      }
    }
  });

  return scores;
}

/**
 * スコアから診断結果を生成
 * @param scores 計算されたスコア
 * @returns 診断結果
 */
export function generateResult(scores: QuizScores): QuizResult {
  // ADHD タイプを判定（最高スコアのタイプ）
  let maxAdhdKey = "ADHD_1";
  (["ADHD_1", "ADHD_2", "ADHD_3", "ADHD_4", "ADHD_5"] as const).forEach(
    (key) => {
      if (scores[key] > scores[maxAdhdKey as keyof QuizScores]) {
        maxAdhdKey = key;
      }
    }
  );

  const adhdId = maxAdhdKey.split("_")[1];
  const adhdInfo = ADHD_TYPES[adhdId];

  // MBTI を判定
  const mbti =
    (scores.E >= scores.I ? "E" : "I") +
    (scores.N >= scores.S ? "N" : "S") +
    (scores.T >= scores.F ? "T" : "F") +
    (scores.P >= scores.J ? "P" : "J");

  // ワンライナーコピーを生成
  const oneLiner = `「${MBTI_COPIES[mbti[0] as keyof typeof MBTI_COPIES]}${MBTI_COPIES[mbti[1] as keyof typeof MBTI_COPIES]}脳タイプ」`;

  return {
    adhdType: adhdInfo.name,
    adhdTypeId: adhdId,
    adhdDesc: adhdInfo.desc,
    mbti,
    oneLiner,
  };
}
