/**
 * 新しい診断ロジック - 12タイプ、30問、6カテゴリスコアリング
 */

export type ADHDCategory = 'hyperfocus' | 'overthinking' | 'energy' | 'execution' | 'social' | 'stimulation';

export interface ADHDType {
  id: number;
  name: string;
  category: ADHDCategory;
  description: string;
  characteristics: string;
  strengths: string[];
  weaknesses: string[];
  suitableEnvironments: string[];
  color: string;
  imageUrl: string;
}

export interface QuizAnswer {
  questionId: number;
  score: number; // 1-5
}

export interface QuizResult {
  mainType: ADHDType;
  categoryScores: Record<ADHDCategory, number>;
  allAnswers: QuizAnswer[];
  timestamp: number;
}

// 12タイプの定義
export const ADHD_TYPES: Record<number, ADHDType> = {
  1: {
    id: 1,
    name: 'ポップコーン脳',
    category: 'hyperfocus',
    description: '過集中クリエイター型',
    characteristics: 'アイデアが次々と弾ける発想型。興味のあることには強烈な集中力を発揮するが、興味のないことには全く集中できない。',
    strengths: ['創造力', '企画力', '没頭力'],
    weaknesses: ['時間感覚を失う', '生活リズムが崩れやすい'],
    suitableEnvironments: ['クリエイティブな職場', '自分のペースで進められる環境', '興味のあるプロジェクト'],
    color: '#FFD700',
    imageUrl: require('@/assets/characters/type_1_popcorn.png'),
  },
  2: {
    id: 2,
    name: 'コーヒー脳',
    category: 'overthinking',
    description: '思考暴走型',
    characteristics: '頭の回転が速く、常に思考が走り続けている。アイデアも不安も同時に考え続けてしまう。',
    strengths: ['思考スピード', '分析力', '戦略思考'],
    weaknesses: ['考えすぎる', '脳が休まらない'],
    suitableEnvironments: ['分析が必要な仕事', '戦略立案の場', '複雑な問題解決'],
    color: '#8B4513',
    imageUrl: require('@/assets/characters/type_2_coffee.png'),
  },
  3: {
    id: 3,
    name: '溶けるアイス脳',
    category: 'energy',
    description: 'エネルギー乱高下型',
    characteristics: 'エネルギーが波状に変動する。元気な時と疲弊した時の差が大きい。',
    strengths: ['バイタリティ', '柔軟性', '適応力'],
    weaknesses: ['エネルギー管理が難しい', '予測不可能'],
    suitableEnvironments: ['変化のある環境', '柔軟な勤務体制', 'リモートワーク'],
    color: '#87CEEB',
    imageUrl: require('@/assets/characters/type_3_icecream.png'),
  },
  4: {
    id: 4,
    name: '冷凍ピザ脳',
    category: 'execution',
    description: '実行機能欠損型',
    characteristics: '温まるまで遅い。でも動き出すと早い。計画は立てるが実行が困難。',
    strengths: ['計画力', 'ひらめき', '一度動き出すと早い'],
    weaknesses: ['実行が遅い', '優柔不断', 'タスク管理が苦手'],
    suitableEnvironments: ['デッドラインが明確な環境', 'ペアワーク', 'アカウンタビリティがある場'],
    color: '#FF6B6B',
    imageUrl: require('@/assets/characters/type_4_frozenPizza.png'),
  },
  5: {
    id: 5,
    name: 'マシュマロ脳',
    category: 'social',
    description: '対人ストレス型',
    characteristics: '人間関係に敏感で疲れやすい。一人の時間が必要。',
    strengths: ['共感力', '優しさ', '細かい配慮'],
    weaknesses: ['対人ストレスが大きい', '疲れやすい'],
    suitableEnvironments: ['少人数チーム', '一人作業の時間がある', 'リモートワーク'],
    color: '#FFB6C1',
    imageUrl: require('@/assets/characters/type_5_marshmallow.png'),
  },
  6: {
    id: 6,
    name: 'エスプレッソ脳',
    category: 'hyperfocus',
    description: '集中覚醒型',
    characteristics: '覚醒しないと動けない。爆発的な行動と静寂の繰り返し。',
    strengths: ['集中力', '爆発力', '決断力'],
    weaknesses: ['覚醒に時間がかかる', 'オンオフが激しい'],
    suitableEnvironments: ['刺激のある環境', 'ハイプレッシャー', 'スタートアップ'],
    color: '#654321',
    imageUrl: require('@/assets/characters/type_6_espresso.png'),
  },
  7: {
    id: 7,
    name: 'わたあめ脳',
    category: 'overthinking',
    description: '空想創造型',
    characteristics: '想像力が豊か。夢を見ることが得意だが、現実との乖離がある。',
    strengths: ['想像力', '創造性', 'ビジョン構築力'],
    weaknesses: ['現実逃避しやすい', '実行が伴わない'],
    suitableEnvironments: ['クリエイティブな環境', 'ビジョン構築の場', 'アイデア出しの場'],
    color: '#FFB6E1',
    imageUrl: require('@/assets/characters/type_7_candyFloss.png'),
  },
  8: {
    id: 8,
    name: 'ラーメン脳',
    category: 'stimulation',
    description: 'パッション型',
    characteristics: '熱い。情熱的に行動する。感情が行動を駆動する。',
    strengths: ['モチベーション力', '楽しむ力', '行動力'],
    weaknesses: ['興味がなくなると動けない', '感情的になりやすい'],
    suitableEnvironments: ['興味のある仕事', '自分のペースで進められる環境', 'チームワーク'],
    color: '#FF8C00',
    imageUrl: require('@/assets/characters/type_8_ramen.png'),
  },
  9: {
    id: 9,
    name: 'チョコレート脳',
    category: 'stimulation',
    description: '報酬駆動型',
    characteristics: '報酬があると動く。ゲーム感覚で楽しむ。',
    strengths: ['ゲーミング力', '楽しむ力', 'モチベーション管理'],
    weaknesses: ['報酬がないと動けない', '飽きやすい'],
    suitableEnvironments: ['報酬システムがある環境', 'ゲーミフィケーション', 'マイルストーン設定'],
    color: '#8B4513',
    imageUrl: require('@/assets/characters/type_9_chocolate.png'),
  },
  10: {
    id: 10,
    name: 'キャラメル脳',
    category: 'execution',
    description: '深集中型',
    characteristics: '一度集中すると深くハマる。しかし切り替えが苦手。',
    strengths: ['深い集中', '専門性構築', 'マスタリング力'],
    weaknesses: ['切り替えが遅い', 'マルチタスク苦手'],
    suitableEnvironments: ['専門分野での深い仕事', '一つのプロジェクトに集中', 'スペシャリスト職'],
    color: '#D2B48C',
    imageUrl: require('@/assets/characters/type_10_caramel.png'),
  },
  11: {
    id: 11,
    name: 'ポテトチップス脳',
    category: 'stimulation',
    description: '刺激衝動型',
    characteristics: '刺激や新しいことを求める。ルーティンが苦手。',
    strengths: ['好奇心', '挑戦力', '新規開拓力'],
    weaknesses: ['飽きやすい', 'ルーティン苦手'],
    suitableEnvironments: ['新規事業', '変化のある環境', 'ベンチャー企業'],
    color: '#FFD700',
    imageUrl: require('@/assets/characters/type_11_potatoChips.png'),
  },
  12: {
    id: 12,
    name: 'ハチミツ脳',
    category: 'social',
    description: 'チーム協調型',
    characteristics: '人との関係性で能力が発揮される。一人よりチームで強い。',
    strengths: ['協調性', 'サポート力', 'チームビルディング'],
    weaknesses: ['一人作業が苦手', '周囲に流されやすい'],
    suitableEnvironments: ['チームワーク重視', 'サポート職', 'コミュニティ'],
    color: '#FFD700',
    imageUrl: require('@/assets/characters/type_12_honey.png'),
  },
};

// カテゴリとタイプのマッピング
export const CATEGORY_TO_TYPES: Record<ADHDCategory, number[]> = {
  hyperfocus: [1, 6],
  overthinking: [2, 7],
  energy: [3],
  execution: [4, 10],
  social: [5, 12],
  stimulation: [8, 9, 11],
};

// 逆マッピング
export const TYPE_TO_CATEGORY: Record<number, ADHDCategory> = {
  1: 'hyperfocus',
  2: 'overthinking',
  3: 'energy',
  4: 'execution',
  5: 'social',
  6: 'hyperfocus',
  7: 'overthinking',
  8: 'stimulation',
  9: 'stimulation',
  10: 'execution',
  11: 'stimulation',
  12: 'social',
};

/**
 * スコアから診断結果を計算
 */
export function calculateResult(answers: QuizAnswer[]): QuizResult {
  const categoryScores: Record<ADHDCategory, number> = {
    hyperfocus: 0,
    overthinking: 0,
    energy: 0,
    execution: 0,
    social: 0,
    stimulation: 0,
  };

  // 各質問のカテゴリを定義（後で質問データから取得）
  // ここでは簡略化のため、質問IDでカテゴリを判定
  answers.forEach((answer) => {
    const questionId = answer.questionId;
    const score = answer.score;

    // 質問1-5: 過集中
    if (questionId >= 1 && questionId <= 5) {
      categoryScores.hyperfocus += score;
    }
    // 質問6-10: 思考暴走
    else if (questionId >= 6 && questionId <= 10) {
      categoryScores.overthinking += score;
    }
    // 質問11-15: エネルギー
    else if (questionId >= 11 && questionId <= 15) {
      categoryScores.energy += score;
    }
    // 質問16-20: 実行機能
    else if (questionId >= 16 && questionId <= 20) {
      categoryScores.execution += score;
    }
    // 質問21-25: 対人ストレス
    else if (questionId >= 21 && questionId <= 25) {
      categoryScores.social += score;
    }
    // 質問26-30: 刺激衝動
    else if (questionId >= 26 && questionId <= 30) {
      categoryScores.stimulation += score;
    }
  });

  // 最もスコアが高いカテゴリを取得
  let maxCategory: ADHDCategory = 'hyperfocus';
  let maxScore = categoryScores.hyperfocus;

  Object.entries(categoryScores).forEach(([category, score]) => {
    if (score > maxScore) {
      maxScore = score;
      maxCategory = category as ADHDCategory;
    }
  });

  // メインタイプを決定
  const typeIds = CATEGORY_TO_TYPES[maxCategory];
  const mainTypeId = typeIds[0]; // 複数ある場合は最初のものを選択
  const mainType = ADHD_TYPES[mainTypeId];

  return {
    mainType,
    categoryScores,
    allAnswers: answers,
    timestamp: Date.now(),
  };
}

/**
 * タイプIDからタイプ情報を取得
 */
export function getADHDType(typeId: number): ADHDType | null {
  return ADHD_TYPES[typeId] || null;
}
