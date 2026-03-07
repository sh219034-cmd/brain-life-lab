/**
 * ADHD 12タイプの脳キャラクター定義
 * 6カテゴリスコアリングロジック
 */

export interface ADHDCharacter {
  id: string;
  type: number; // 1-12
  name: string; // 例：ポップコーン脳
  category: string; // 過集中、思考暴走、エネルギー、実行機能、対人ストレス、刺激衝動
  description: string;
  characteristics: string;
  strengths: string[];
  weaknesses: string[];
  suitableEnvironment: string;
  color: string;
  textColor: string;
  imageUrl: string;
}

export interface QuizScores {
  hyperfocus: number; // 過集中
  thoughtRunaway: number; // 思考暴走
  energyFluctuation: number; // エネルギー波
  executiveFunction: number; // 実行機能
  interpersonalStress: number; // 対人ストレス
  stimulusImpulse: number; // 刺激衝動
}

export interface QuizResult {
  typeId: number;
  typeName: string;
  category: string;
  description: string;
  characteristics: string;
  strengths: string[];
  weaknesses: string[];
  suitableEnvironment: string;
  scores: QuizScores;
}

// 12タイプのキャラクター定義
export const ADHD_CHARACTERS_12: Record<number, ADHDCharacter> = {
  1: {
    id: "type_1",
    type: 1,
    name: "ポップコーン脳",
    category: "hyperfocus",
    description: "過集中クリエイター型",
    characteristics:
      "アイデアが次々と弾ける発想型。興味のあることには強烈な集中力を発揮するが、興味のないことには全く集中できない。",
    strengths: ["創造力", "企画力", "没頭力"],
    weaknesses: ["時間感覚を失う", "生活リズムが崩れやすい"],
    suitableEnvironment:
      "自分のペースで進められる環境。興味のある案件に集中できる職場。",
    color: "#FFE4B5",
    textColor: "#8B4513",
    imageUrl: "file:///home/ubuntu/brain-life-lab-app/assets/characters/type_1_popcorn.png",
  },
  2: {
    id: "type_2",
    type: 2,
    name: "コーヒー脳",
    category: "thoughtRunaway",
    description: "思考暴走型",
    characteristics:
      "思考の回転が速く、常に頭の中で考えが走っているタイプ。アイデアも不安も同時に考え続けてしまう。",
    strengths: ["思考スピード", "分析力", "戦略思考"],
    weaknesses: ["考えすぎる", "脳が休まらない"],
    suitableEnvironment:
      "思考を整理できる環境。定期的な休息が取れる職場。",
    color: "#D2B48C",
    textColor: "#654321",
    imageUrl: "file:///home/ubuntu/brain-life-lab-app/assets/characters/type_2_coffee.png",
  },
  3: {
    id: "type_3",
    type: 3,
    name: "溶けるアイス脳",
    category: "energyFluctuation",
    description: "エネルギー乱高下型",
    characteristics:
      "エネルギーの波が激しく、集中力や行動力が日によって大きく変わる。調子が良い日は非常に高い生産性を出すが、疲れると完全に動けなくなる。",
    strengths: ["爆発的な集中力", "クリエイティブ"],
    weaknesses: ["燃え尽きやすい", "体調や気分に左右されやすい"],
    suitableEnvironment:
      "柔軟な勤務体制。調子に合わせて進められる環境。",
    color: "#E0FFFF",
    textColor: "#006666",
    imageUrl: "file:///home/ubuntu/brain-life-lab-app/assets/characters/type_3_icecream.png",
  },
  4: {
    id: "type_4",
    type: 4,
    name: "冷凍ピザ脳",
    category: "executiveFunction",
    description: "実行機能ブレーキ型",
    characteristics:
      "やる気はあるが行動開始が難しい。締切直前になると急に動き出すタイプ。",
    strengths: ["短期集中", "追い込み力"],
    weaknesses: ["先延ばし", "タスク開始が苦手"],
    suitableEnvironment:
      "締切が明確な環境。段階的なサポートがある職場。",
    color: "#FFE4E1",
    textColor: "#8B0000",
    imageUrl: "file:///home/ubuntu/brain-life-lab-app/assets/characters/type_4_frozenPizza.png",
  },
  5: {
    id: "type_5",
    type: 5,
    name: "マシュマロ脳",
    category: "interpersonalStress",
    description: "対人ストレス感受型",
    characteristics:
      "感受性が高く、人間関係の影響を受けやすい。共感力が高いタイプ。",
    strengths: ["共感力", "優しさ"],
    weaknesses: ["人に気を使いすぎる", "ストレスを溜めやすい"],
    suitableEnvironment:
      "人間関係が穏やかな環境。サポート体制が整った職場。",
    color: "#FFF0F5",
    textColor: "#8B008B",
    imageUrl: "file:///home/ubuntu/brain-life-lab-app/assets/characters/type_5_marshmallow.png",
  },
  6: {
    id: "type_6",
    type: 6,
    name: "エスプレッソ脳",
    category: "stimulusImpulse",
    description: "瞬間集中スプリント型",
    characteristics:
      "短時間の集中力が非常に高く、瞬間的に大きな成果を出すタイプ。",
    strengths: ["瞬発力", "行動力"],
    weaknesses: ["長時間作業が苦手"],
    suitableEnvironment:
      "短期プロジェクト中心の環境。定期的な休息が取れる職場。",
    color: "#F5DEB3",
    textColor: "#654321",
    imageUrl: "file:///home/ubuntu/brain-life-lab-app/assets/characters/type_6_espresso.png",
  },
  7: {
    id: "type_7",
    type: 7,
    name: "わたあめ脳",
    category: "hyperfocus",
    description: "自由発想クリエイティブ型",
    characteristics:
      "思考が自由に広がり、独創的なアイデアを生み出すタイプ。",
    strengths: ["発想力", "柔軟性"],
    weaknesses: ["現実的な実行が苦手"],
    suitableEnvironment:
      "創造的な環境。実行サポートがある職場。",
    color: "#FFB6C1",
    textColor: "#8B0000",
    imageUrl: "file:///home/ubuntu/brain-life-lab-app/assets/characters/type_7_candyFloss.png",
  },
  8: {
    id: "type_8",
    type: 8,
    name: "ラーメン脳",
    category: "stimulusImpulse",
    description: "情熱突進アクション型",
    characteristics:
      "やると決めたら一気に突き進む、行動力の高いタイプ。",
    strengths: ["情熱", "行動力"],
    weaknesses: ["衝動性"],
    suitableEnvironment:
      "チャレンジできる環境。ビジョンが明確な職場。",
    color: "#FFD700",
    textColor: "#8B4513",
    imageUrl: "file:///home/ubuntu/brain-life-lab-app/assets/characters/type_8_ramen.png",
  },
  9: {
    id: "type_9",
    type: 9,
    name: "チョコレート脳",
    category: "hyperfocus",
    description: "報酬モチベーション型",
    characteristics:
      "楽しさやご褒美があると、やる気が一気に高まるタイプ。興味ベースで行動する。",
    strengths: ["モチベーション力", "楽しむ力"],
    weaknesses: ["興味がなくなると動けない"],
    suitableEnvironment:
      "やりがいを感じられる環境。興味のある案件が豊富な職場。",
    color: "#8B4513",
    textColor: "#FFFFFF",
    imageUrl: "file:///home/ubuntu/brain-life-lab-app/assets/characters/type_9_chocolate.png",
  },
  10: {
    id: "type_10",
    type: 10,
    name: "キャラメル脳",
    category: "thoughtRunaway",
    description: "深掘り没頭型",
    characteristics:
      "一度集中すると深くハマる。切り替えが苦手なタイプ。",
    strengths: ["深い集中"],
    weaknesses: ["切り替えが遅い"],
    suitableEnvironment:
      "深掘りできる環境。切り替えの時間が取れる職場。",
    color: "#DAA520",
    textColor: "#FFFFFF",
    imageUrl: "file:///home/ubuntu/brain-life-lab-app/assets/characters/type_10_caramel.png",
  },
  11: {
    id: "type_11",
    type: 11,
    name: "ポテトチップス脳",
    category: "stimulusImpulse",
    description: "刺激追求チャレンジ型",
    characteristics:
      "新しい刺激や挑戦を求める。ルーティンが苦手。",
    strengths: ["好奇心", "挑戦力"],
    weaknesses: ["飽きやすい"],
    suitableEnvironment:
      "新しいチャレンジが常にある環境。変化に富んだ職場。",
    color: "#FF6347",
    textColor: "#FFFFFF",
    imageUrl: "file:///home/ubuntu/brain-life-lab-app/assets/characters/type_11_potatoChips.png",
  },
  12: {
    id: "type_12",
    type: 12,
    name: "ハチミツ脳",
    category: "interpersonalStress",
    description: "協力共感サポート型",
    characteristics:
      "人との関係性の中で力を発揮する。一人よりチームで強い。",
    strengths: ["協調性", "サポート力"],
    weaknesses: ["一人作業が苦手"],
    suitableEnvironment:
      "チームワークが重視される環境。コミュニケーションが活発な職場。",
    color: "#FFD700",
    textColor: "#8B4513",
    imageUrl: "file:///home/ubuntu/brain-life-lab-app/assets/characters/type_12_honey.png",
  },
};

/**
 * カテゴリから対応するタイプを取得
 */
export function getTypeByCategory(category: string): number {
  const categoryMap: Record<string, number> = {
    hyperfocus: 1, // ポップコーン脳
    thoughtRunaway: 2, // コーヒー脳
    energyFluctuation: 3, // 溶けるアイス脳
    executiveFunction: 4, // 冷凍ピザ脳
    interpersonalStress: 5, // マシュマロ脳
    stimulusImpulse: 11, // ポテトチップス脳
  };
  return categoryMap[category] || 1;
}

/**
 * タイプIDからキャラクターを取得
 */
export function getCharacterByType(typeId: number): ADHDCharacter | null {
  return ADHD_CHARACTERS_12[typeId] || null;
}

/**
 * 全キャラクターを取得
 */
export function getAllCharacters(): ADHDCharacter[] {
  return Object.values(ADHD_CHARACTERS_12).sort((a, b) => a.type - b.type);
}

/**
 * スコアに基づいて最適なタイプを判定
 */
export function determineType(scores: QuizScores): number {
  const scoreEntries = [
    { category: "hyperfocus", score: scores.hyperfocus },
    { category: "thoughtRunaway", score: scores.thoughtRunaway },
    { category: "energyFluctuation", score: scores.energyFluctuation },
    { category: "executiveFunction", score: scores.executiveFunction },
    { category: "interpersonalStress", score: scores.interpersonalStress },
    { category: "stimulusImpulse", score: scores.stimulusImpulse },
  ];

  const maxEntry = scoreEntries.reduce((max, current) =>
    current.score > max.score ? current : max
  );

  return getTypeByCategory(maxEntry.category);
}
