/**
 * 脳タイプ12診断 - 新診断ロジック
 * 6特性×3問 = 18問で、行動ベースの信頼感のある心理テスト構造
 */

export interface Question {
  id: number;
  text: string;
  trait: TraitType; // 測定する特性
}

export type TraitType = "ideation" | "deepFocus" | "impulse" | "deadline" | "empathy" | "reward";

export interface TraitScores {
  ideation: number; // 発想拡散（3-15点）
  deepFocus: number; // 深掘り集中（3-15点）
  impulse: number; // 衝動行動（3-15点）
  deadline: number; // 締切覚醒（3-15点）
  empathy: number; // 共感感受（3-15点）
  reward: number; // 報酬動機（3-15点）
}

export interface QuizResult {
  primaryTrait: TraitType; // 主特性
  secondaryTrait: TraitType; // 補足傾向
  primaryScore: number;
  secondaryScore: number;
  scores: TraitScores;
}

// 18問の質問（6特性×3問）
export const QUESTIONS: Question[] = [
  // 発想拡散（Ideation）
  {
    id: 1,
    text: "会話中に、新しいアイデアや別の話題が次々と浮かぶ",
    trait: "ideation",
  },
  {
    id: 2,
    text: "1つの話題から、どんどん連想が広がって、別の考えに飛ぶことが多い",
    trait: "ideation",
  },
  {
    id: 3,
    text: "考えが横に広がりやすく、複数の可能性を同時に考えることが得意",
    trait: "ideation",
  },

  // 深掘り集中（Deep Focus）
  {
    id: 4,
    text: "興味を持つと、その分野について長時間調べ続けることができる",
    trait: "deepFocus",
  },
  {
    id: 5,
    text: "1つのテーマに深く没頭して、細かい部分まで理解したくなる",
    trait: "deepFocus",
  },
  {
    id: 6,
    text: "好きなことに集中しすぎて、周りの声が全く聞こえなくなることがある",
    trait: "deepFocus",
  },

  // 衝動行動（Impulse）
  {
    id: 7,
    text: "思いついたらすぐに行動してしまい、後先を考えないことがある",
    trait: "impulse",
  },
  {
    id: 8,
    text: "やってみてから考えることが多く、計画より実行が先になる",
    trait: "impulse",
  },
  {
    id: 9,
    text: "衝動的に新しい買い物をしたり、新しいプロジェクトを始めたくなる",
    trait: "impulse",
  },

  // 締切覚醒（Deadline Awakening）
  {
    id: 10,
    text: "締切が近づくと急に集中力が高まり、本気が出せる",
    trait: "deadline",
  },
  {
    id: 11,
    text: "ギリギリになると能力を発揮して、期限直前に一気に作業を完成させる",
    trait: "deadline",
  },
  {
    id: 12,
    text: "締切がないと、なかなか行動に移せない傾向がある",
    trait: "deadline",
  },

  // 共感感受（Empathy Sensitivity）
  {
    id: 13,
    text: "人の感情や気分に敏感に反応して、影響を受けやすい",
    trait: "empathy",
  },
  {
    id: 14,
    text: "場の空気を敏感に感じ取り、周囲の雰囲気に左右されることが多い",
    trait: "empathy",
  },
  {
    id: 15,
    text: "人間関係の小さな変化に気づき、深読みして落ち込むことがある",
    trait: "empathy",
  },

  // 報酬動機（Reward Motivation）
  {
    id: 16,
    text: "楽しいことやワクワクすることがあると、やる気が大きく高まる",
    trait: "reward",
  },
  {
    id: 17,
    text: "ご褒美や報酬があると、頑張る力が出やすい",
    trait: "reward",
  },
  {
    id: 18,
    text: "興味や好きなことには強く動くが、つまらないことは続かない",
    trait: "reward",
  },
];

/**
 * 初期スコアオブジェクトを作成
 */
export function createInitialScores(): TraitScores {
  return {
    ideation: 0,
    deepFocus: 0,
    impulse: 0,
    deadline: 0,
    empathy: 0,
    reward: 0,
  };
}

/**
 * ユーザーの回答からスコアを計算
 * @param answers 各質問への回答スコア（1-5）
 * @returns 計算されたスコア
 */
export function calculateScores(answers: (number | null)[]): TraitScores {
  const scores = createInitialScores();

  QUESTIONS.forEach((q, i) => {
    const answer = answers[i] ?? 0;
    if (answer > 0) {
      scores[q.trait] += answer;
    }
  });

  return scores;
}

/**
 * スコアから診断結果を生成
 * @param scores 計算されたスコア
 * @returns 診断結果
 */
export function generateResult(scores: TraitScores): QuizResult {
  const traits: TraitType[] = ["ideation", "deepFocus", "impulse", "deadline", "empathy", "reward"];

  // スコアを降順でソート
  const sorted = traits.sort((a, b) => scores[b] - scores[a]);

  const primaryTrait = sorted[0];
  const secondaryTrait = sorted[1];

  return {
    primaryTrait,
    secondaryTrait,
    primaryScore: scores[primaryTrait],
    secondaryScore: scores[secondaryTrait],
    scores,
  };
}

/**
 * 特性から12タイプへの分岐ロジック
 * @param result 診断結果
 * @returns タイプID（1-12）
 */
export function mapTraitsToTypeId(result: QuizResult): number {
  const { primaryTrait, secondaryTrait } = result;

  // 6特性×2タイプ = 12タイプの分岐ロジック
  // 主特性が同じでも、2番目の特性によってタイプが変わる

  if (primaryTrait === "ideation") {
    // 発想拡散系
    // 深掘り集中が高い → 創造の泉脳（1）
    // 衝動行動が高い → 自由発想クリエイティブ脳（2）
    return secondaryTrait === "deepFocus" ? 1 : 2;
  }

  if (primaryTrait === "deepFocus") {
    // 深掘り集中系
    // 思考の渦脳（3）: 思考・分析が強い場合
    // 深掘り没頭脳（4）: 集中・没頭が強い場合
    return secondaryTrait === "ideation" ? 3 : 4;
  }

  if (primaryTrait === "impulse") {
    // 衝動行動系
    // 情熱突進アクション脳（5）: 報酬動機が高い場合
    // 刺激追求チャレンジ脳（6）: 報酬動機が低い場合
    return secondaryTrait === "reward" ? 5 : 6;
  }

  if (primaryTrait === "deadline") {
    // 締切覚醒系
    // ロケットスタート脳（7）: 実行機能が弱い場合
    // 瞬発力の鬼脳（8）: 集中力が高い場合
    return secondaryTrait === "deepFocus" ? 8 : 7;
  }

  if (primaryTrait === "empathy") {
    // 共感感受系
    // 共感センサー脳（9）: 対人ストレスが強い場合
    // 協力共感サポート脳（10）: 報酬動機が高い場合
    return secondaryTrait === "reward" ? 10 : 9;
  }

  if (primaryTrait === "reward") {
    // 報酬動機系
    // 波乗り脳（11）: エネルギー乱高下が強い場合
    // 報酬モチベーション脳（12）: 共感感受が高い場合
    return secondaryTrait === "empathy" ? 12 : 11;
  }

  return 1; // デフォルト
}

/**
 * タイプIDから脳タイプ名へのマッピング
 */
export const TYPE_ID_TO_NAME: Record<number, string> = {
  1: "創造の泉脳",
  2: "自由発想クリエイティブ脳",
  3: "思考の渦脳",
  4: "深掘り没頭脳",
  5: "情熱突進アクション脳",
  6: "刺激追求チャレンジ脳",
  7: "ロケットスタート脳",
  8: "瞬発力の鬼脳",
  9: "共感センサー脳",
  10: "協力共感サポート脳",
  11: "波乗り脳",
  12: "報酬モチベーション脳",
};
