/**
 * 30問の診断質問 - 6カテゴリ × 5問
 */

export type QuestionCategory = 'hyperfocus' | 'overthinking' | 'energy' | 'execution' | 'social' | 'stimulation';

export interface Question {
  id: number;
  text: string;
  category: QuestionCategory;
}

export const QUIZ_QUESTIONS: Question[] = [
  // カテゴリ1: 過集中（質問1-5）
  {
    id: 1,
    text: '好きなことに取り組むと、時間を忘れて没頭してしまう',
    category: 'hyperfocus',
  },
  {
    id: 2,
    text: '興味のあることには異常なほどの集中力を発揮する',
    category: 'hyperfocus',
  },
  {
    id: 3,
    text: 'やり始めると止められなくなることがよくある',
    category: 'hyperfocus',
  },
  {
    id: 4,
    text: '興味のないことには全く集中できない',
    category: 'hyperfocus',
  },
  {
    id: 5,
    text: '好きなプロジェクトでは人並み以上のパフォーマンスを発揮する',
    category: 'hyperfocus',
  },

  // カテゴリ2: 思考暴走（質問6-10）
  {
    id: 6,
    text: '頭がいつも何かを考えている状態が続く',
    category: 'overthinking',
  },
  {
    id: 7,
    text: '複数のことを同時に考えてしまう',
    category: 'overthinking',
  },
  {
    id: 8,
    text: '夜寝る時に、いろいろなことが頭をよぎる',
    category: 'overthinking',
  },
  {
    id: 9,
    text: 'アイデアと不安が同時に浮かぶことがある',
    category: 'overthinking',
  },
  {
    id: 10,
    text: '一度考え始めると、なかなか思考が止まらない',
    category: 'overthinking',
  },

  // カテゴリ3: エネルギー乱高下（質問11-15）
  {
    id: 11,
    text: '元気な時と疲弊した時の差が大きい',
    category: 'energy',
  },
  {
    id: 12,
    text: 'エネルギーが波状に変動する',
    category: 'energy',
  },
  {
    id: 13,
    text: 'やる気が出ない日が続くことがある',
    category: 'energy',
  },
  {
    id: 14,
    text: '気分によってパフォーマンスが大きく変わる',
    category: 'energy',
  },
  {
    id: 15,
    text: 'エネルギー管理が難しいと感じる',
    category: 'energy',
  },

  // カテゴリ4: 実行機能（質問16-20）
  {
    id: 16,
    text: 'やることはわかっているのに、なかなか始められない',
    category: 'execution',
  },
  {
    id: 17,
    text: '計画は立てるが、実行が伴わないことが多い',
    category: 'execution',
  },
  {
    id: 18,
    text: 'タスク管理が苦手だ',
    category: 'execution',
  },
  {
    id: 19,
    text: '優柔不断で決断に時間がかかる',
    category: 'execution',
  },
  {
    id: 20,
    text: 'デッドラインが近づくまで動けない',
    category: 'execution',
  },

  // カテゴリ5: 対人ストレス（質問21-25）
  {
    id: 21,
    text: '人間関係に敏感で疲れやすい',
    category: 'social',
  },
  {
    id: 22,
    text: '他者の感情に影響されやすい',
    category: 'social',
  },
  {
    id: 23,
    text: '一人の時間が必要だ',
    category: 'social',
  },
  {
    id: 24,
    text: '人付き合いが得意ではない',
    category: 'social',
  },
  {
    id: 25,
    text: '対人関係でストレスを感じることが多い',
    category: 'social',
  },

  // カテゴリ6: 刺激衝動（質問26-30）
  {
    id: 26,
    text: '新しいことに挑戦するのが好きだ',
    category: 'stimulation',
  },
  {
    id: 27,
    text: 'ルーティンが苦手で飽きやすい',
    category: 'stimulation',
  },
  {
    id: 28,
    text: '刺激を求めてしまう傾向がある',
    category: 'stimulation',
  },
  {
    id: 29,
    text: '衝動的に行動してしまうことがある',
    category: 'stimulation',
  },
  {
    id: 30,
    text: '同じことの繰り返しは耐えられない',
    category: 'stimulation',
  },
];

/**
 * 質問を取得
 */
export function getQuestion(questionId: number): Question | null {
  return QUIZ_QUESTIONS.find((q) => q.id === questionId) || null;
}

/**
 * カテゴリ別に質問を取得
 */
export function getQuestionsByCategory(category: QuestionCategory): Question[] {
  return QUIZ_QUESTIONS.filter((q) => q.category === category);
}
