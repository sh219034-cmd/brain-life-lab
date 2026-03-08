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
    imageUrl: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375747824/JAZQmxUcKmIcgMsl.png?Expires=1804518008&Signature=ifeZqf2~uUlgeXQrt~hK72HOJKyPROdcGGKV2qphwL3Wvxg7spKGuQBVXkqIo9RDjypfvZYGZx4sy3krtxFEpH0LgFsLOMJ6NVLGEnXYGNsQ~GKgKGMnNPlX9Tm3awHprHtAoUqiyVqLGefd4DriyJCGoepmrqYzdG6LalFa-lkmTRvzMYCJ51W3NCBTDVSQfJBkTz4eU3Vn5-p4Gt08RYVX8OyAPJVlM0hB40cdOGKT0WtOps7FyxPVUO1T9Cgym~n~kvQ2gBx9HediS6X5wM3ie6FErvZzCeK9ZYE~ARAjUVTssUS4gTuQpsL0ipMYoxMULQ43tMZUJTSCXKbeqw__&Key-Pair-Id=K2HSFNDJXOU9YS',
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
    imageUrl: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375747824/lVsvyzOWrrCZqpLp.png?Expires=1804518060&Signature=e2dPq5gu8bHCMK9bHAyQG6woeOwgzs-h48sqEIjNX5Xax3RYu9xDwKtDSLWk8HYfIr4abN2l7S2mKH6OuNkIC3gByLcYV-9Ub0T-GaX~5DIij8SQkeQPzeJ1AW9OI6KPLDvyZXv8OvGw3yNUCL0sO51S1RDSSmuaYUDHUDpJ0kIGU2eCCYpJb0q9Df~LjiZBM38-hPyR5hzO0tCM6-K3vRnE4uCEl3EwZLlh3ylOYT-ai9IAd219KK5ffwexun~MMb3s-CQpVnu6-0eiBqLFYdXXPG8VeX1eMtsLneKzr1vovxTYUrsK~JnnvtvePkjzIlWzgN27ylmsaDAnCYAgBw__&Key-Pair-Id=K2HSFNDJXOU9YS',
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
    imageUrl: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375747824/TnKxinGzAuPahnxt.png?Expires=1804518064&Signature=Wkl6dEBzKwWwxzlV34Flnb5KnFDWlb4LJzSs294COG~EkmmWpZX9PxpGQ5H5dUNA3bmPG7jVaUfLICq9TmL98CJoXjmFlsCu3fjKBqTUbQWzEo9MoOoASB~S172SVTwuB4T3GDpxbvuHht-Cn4CwnZ9pKLVZv0gyxLqKbKUJ8l7fe~K~5TuYFlkwfbqA~XTrM2QnQuZMN5YJrlfflqOnrkIZI~48Bgo2feWM44ckN9ICRP3NgonBEs6eWrD4VaiRoQBUeIt4FC9Q-ZIiPcW2nhH-h51-U1lmRTpeWjAFpZ6MA5OQlnoBHnPNuK1nOZZQMYl9oU-1j0gy1qUkN3G3MA__&Key-Pair-Id=K2HSFNDJXOU9YS',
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
    imageUrl: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375747824/TWDDkZnkdorPobBg.png?Expires=1804518067&Signature=XpWW4EaKN1iWSJOZxR7XUgtWF5zcrFiQFWiL~qXQf6N3MiidhKBF6E6qylmygB~RpTpoQj4GlPFqgoSQ0tcx~8~H351rnjqHff4bRg~Kp7OunSUKXh0Qid0JPmFPeW6Z2oreLiYtDqPsRHvwnJ4MKpbmfI2g0SpcSnmRjX5CvLDdpg~dH7-YsTqdzvU24Im3ouMP82UjqH6S2t3COwIh0hbEPm~OUwqi3cd1hoGglcxTcB7EeROxu8MRiqjFpdP5X7S6f9Q3s5k7W3OXn4KFX~yr5KCCZsGcHeuL6jr6EYgUR9ZDgnjnbUuEvNqppaJTB0FTrlcKLpS~WQT~B6JKjw__&Key-Pair-Id=K2HSFNDJXOU9YS',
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
    imageUrl: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375747824/VhgPxXGZPtHyMmBF.png?Expires=1804518071&Signature=nZzD8r64r7teapxSnrSbeV-TJf5McGSmvmJeKmB~2e2nym1FJQ4SLHX~3OvDFcPjFOwPqStJzPfGVisjFgntVOzTyckNajcuwzRJfTLnyMMBDp5CRzRjEaUR8cgFLAa8CzIBb6XFydV6ojxHgCSSlMyDRpMuo~9oAPVAHIYnr1kN-jNK8TeZ6BkmLpby3JrQsZuvBqoCpXm5uyjc~jaJ7i41q1AAPeFhtUR2fdb236ZaddvvzPOz87XwYyRxmxW8raTtB5O~CR-fqkYt4Bxu5A913GzNC0MB7Qp9QhIP~rgnb5QAXz9Cl0Sq0kdrPQH2LfZKkuFEU4muP4vtbUb9QQ__&Key-Pair-Id=K2HSFNDJXOU9YS',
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
    imageUrl: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375747824/xeHUXnSDAOKVgGYa.png?Expires=1804518074&Signature=k2Bi2zMt352jWknaARNtUQKcvOLE3XH5uwH89tr-gdF4F4t2aef6s-7VTjpbvNmRdUOiUn4b9~dleiUYQ4X4jNn0rnoWzvmUASo7kS9VmxE4jIHlxD1bimWXZ~nIj~pIHvB3tWH4iGzF5-0zkoA0f4FNfPhShiTwiOR28DxEQ~ci4jTJTKmqpF2FH44W9oYs1g4kU1G-3v9ee15alpHry7YwXGGg7O8MvQSi4uApvo~CIzZbAjUFngf4YvTr~2shQhxAJskbzfofgaUFHFtNfC4BEx0Z8uNBSlE20eXdoOOCtxMX4bzWU-20XuBXHjG4nJgmOGSQkWQ4C1u3DZ2KyA__&Key-Pair-Id=K2HSFNDJXOU9YS',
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
    imageUrl: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375747824/QcDAsrqRUMsYxJxo.png?Expires=1804518078&Signature=kkpim~ph8QFk-RykYTp7RFaSvDZX1B8AzCVllSvCVWItE3BdZRf2OmFJFMcG2OcgLMErjVGT7Aiu58PzJ3Eqh6M1DCO2vE--Qi3~r5SZSEDmRCXAoQ4PgnPgdMTRNl7xT6SpqptypkE~zC9HuVRyrgmuxWLx7amqYgd23WNIxZv9rl8RvCHijQ8l21Ms6g4z3bi-FhcWWkt~KmqmHWIQYaP2fc5az9IfiqBJYknWKN2BID4vRqOhFtkcpG-WCmNdf8dVszNaQYle0HcKwiyKkFiBdPy-lC3eLI-947qh~BwRw7jofIVYSSRSf4fQ9HkVA654hxoessTLX7D7tw8atg__&Key-Pair-Id=K2HSFNDJXOU9YS',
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
    imageUrl: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375747824/EavwgGgthXmYNgdb.png?Expires=1804518081&Signature=n7gHyOiGkhAwl1MMIKnVsNwFSdt-QDedVmnC6i9jsKOoBZxXJvU5ncf3Y-EC06BKWRsqopeoQWGSc3ZagqTaBAY26N2UNtfqwZA1Wyk7Xy-Ld720mvTwyeHPhZV7vSMBUiZ443aLWeFep4BaV6YYPxHj-3BGMAz8~yWF4RMH5QxF50apOgFhKfLivrlSufV4VmDQD0sNHdS-pbO49Zyo3~rZaNN6HK5suIVJz0GfvvEqIxBTK2k8qKhvY7ePC6cgiKT1DWevFK0rm4tLGSepqk9lK14pgoZci9Jgw~t4vhBYATKDSVgrSpb~TZN-dxs6GqU1GZLLxme58LUbVnY7Wg__&Key-Pair-Id=K2HSFNDJXOU9YS',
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
    imageUrl: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375747824/ThZLmczkckUsDQLw.png?Expires=1804518085&Signature=B5OpaX4Iv6x-J~io7E0al-l1YlqjBON1Z6Rb0oXCV0RmHfUpDG2pQJirJbkjhmQG55i-kphMMNcjelqnA4vwaJCWwT9lCdskiq4joKlNjzZCvbdcAi3R09p3UVRA~Gw6o5zozNceoOfWw19XizyhoS0JqR2DVvDWROwcR6heWKeFsHoOxb3FbE3ALw0vgrmYeIb0UBIHRQFy32kkUiHeFJkhCQATW1poAJ8iL8~1NlLFAB1L9PeSSR7as4fj1o1ky76i6uHpxbjl4rKFdlZBkS-Xf4poOr19dcp3o7jA0WixNyh11dzZpuFa9A5kiYTBFeK6Nd2Lyf9KxAIi3pMjFw__&Key-Pair-Id=K2HSFNDJXOU9YS',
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
    imageUrl: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375747824/giIZeVNSnxidVSGu.png?Expires=1804518094&Signature=s92BTOKAV0IFcE53~GQuKrT0FZouQFN4NYIJnIK0Vtsue80qtf~YSX3se6NcKUUC1t2fKmIhW37ezwdagNYgUTTllEpwEDP8Y35lFq2r4Doqb~keI95bFp5dpUzv~BsdDYyur59P10MPSpV13eU4Gh7eSGDJ5h0jPS~agIsGOqaKgCPyGSHzAp35hE57mXjb~D~YnoBdFh2VPBNMY6yC1YhQvN62vxAi01q6dd2RsH5OWTSFPU0YVbTTo-vPhSeJHTXEo1W62b1pEqVc-mbb1qSEC8ogXUZ~QHRIvg65SN8cn3Qbeb031t0fgyjiIEW6Hjkq~lPAhVy6Ir6aHLHAFg__&Key-Pair-Id=K2HSFNDJXOU9YS',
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
    imageUrl: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375747824/UhHrBbPOkwpGUupZ.png?Expires=1804518094&Signature=F2aXfvFE1i-t2opclW7b-y4fNJivvKvgjN3V6mZBnIyzMLDIx5plaNEK6sl-NUEe0ZUN9NH1jXAEQT-5fP1IW8mExnI~0eJ-O4FZazF6FJFSGJiRVAbS4FdnU6q~6R-eUV~C6QN5nXbYIqzqVZcXgyBvY8HOr1J7jrWPdG1ResSP7V-AU47xiDG7ToeVtnAX60Ubb7M5DdKe5JVlQX1ssZdXhlmjMooL4BcOnVrpEbkMV30Cp70XCJJk9SwtZX0ajS7Bo-ZT~8p7wTpnHpg8IaUKc2Sgnktxtb-TAxeqojv~14-B8PDuqb1oHz~-GTOJD0obse0TLT9INqlIZFSy-g__&Key-Pair-Id=K2HSFNDJXOU9YS',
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
    imageUrl: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375747824/wcJMttdCRicAtsMS.png?Expires=1804518094&Signature=f7By2mz60Hz0tbOVFeHuosRo3UXZ8~LcbBxa7Zf4dUuOubq0Mh8roLa3LW6uh2nLY-DY3WxBgkXWLQUL9gint9bFqIAWzFD-fhT-6jRDyJWFwF0I41uSw4Jrn-sfVHZHGgWcdAgMP24IgXZ~alYVGN~leALsM2-cqnkcBvBelXWh2v47FzScdIrHh55dg-rXn~05BSlT2oPKL9vHjO4znh5K204fLfoI1ALILWFKtil85BWavSUpOgwsv8Dez1-jZIvT~TLOYsc8V8BReol6ddaLOAsJFjRTi2MnwgWhl59tZRHfYUIBCFzvhY21eDdrnrsgVMmcJyGP2eZHp6Zabw__&Key-Pair-Id=K2HSFNDJXOU9YS',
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
