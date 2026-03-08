/**
 * ADHD脳12タイプのマスターデータ
 * 一覧ページと結果ページで使用する唯一のデータソース
 */

import { ImageSourcePropType } from "react-native";

export interface ADHDType {
  id: number;
  name: string; // 脳タイプ名（例：ポップコーン脳）
  type: string; // ○○型（例：過集中クリエイター型）
  description: string; // 特徴
  strengths: string; // 強み（/で区切られた複数項目）
  weaknesses: string; // 弱み
  environment: string; // 向いてる環境
  imageUrl: ImageSourcePropType; // キャラクター画像（require() またはURL）
  color: string; // タイプカラー
  textColor: string; // テキスト色
}

export const ADHD_TYPES_MASTER: ADHDType[] = [
  {
    id: 1,
    name: "ポップコーン脳",
    type: "過集中クリエイター型",
    description: "アイデアが次々と弾ける発想型。興味のあることには強烈な集中力を発揮する。",
    strengths: "発想力 / 企画力 / 没頭力",
    weaknesses: "興味のない作業が苦手 / 生活リズムが崩れやすい",
    environment: "企画 / クリエイティブ / 起業",
    imageUrl: require("@/assets/characters/type_1_popcorn.png"),
    color: "#FFF4E6",
    textColor: "#FF9800",
  },
  {
    id: 2,
    name: "コーヒー脳",
    type: "思考暴走型",
    description: "思考の回転が速く、常に頭の中で考えが走っているタイプ。",
    strengths: "分析力 / 思考スピード",
    weaknesses: "考えすぎる / 脳が休まりにくい",
    environment: "戦略 / 企画 / コンサル",
    imageUrl: require("@/assets/characters/type_2_coffee.png"),
    color: "#F3E5AB",
    textColor: "#8B6F47",
  },
  {
    id: 3,
    name: "溶けるアイス脳",
    type: "エネルギー乱高下型",
    description: "エネルギーの波が激しく、集中力や行動力が日によって変わる。",
    strengths: "爆発的集中力 / 創造力",
    weaknesses: "燃え尽きやすい / 継続が苦手",
    environment: "クリエイティブ / 起業",
    imageUrl: require("@/assets/characters/type_3_icecream.png"),
    color: "#E3F2FD",
    textColor: "#1976D2",
  },
  {
    id: 4,
    name: "冷凍ピザ脳",
    type: "実行機能ブレーキ型",
    description: "やる気はあるが行動開始が難しい。締切直前になると覚醒する。",
    strengths: "短期集中 / 追い込み力",
    weaknesses: "先延ばし / タスク開始が苦手",
    environment: "締切のある仕事 / チーム作業",
    imageUrl: require("@/assets/characters/type_4_frozenPizza.png"),
    color: "#FCE4EC",
    textColor: "#C2185B",
  },
  {
    id: 5,
    name: "マシュマロ脳",
    type: "対人ストレス感受型",
    description: "感受性が高く、人間関係の影響を受けやすい。",
    strengths: "共感力 / 優しさ",
    weaknesses: "人に気を使いすぎる",
    environment: "福祉 / 接客 / カウンセリング",
    imageUrl: require("@/assets/characters/type_5_marshmallow.png"),
    color: "#F3E5F5",
    textColor: "#7B1FA2",
  },
  {
    id: 6,
    name: "エスプレッソ脳",
    type: "瞬間集中スプリント型",
    description: "短時間の集中力が非常に高い瞬発型。",
    strengths: "瞬発力 / 行動力",
    weaknesses: "長時間作業が苦手",
    environment: "短期プロジェクト",
    imageUrl: require("@/assets/characters/type_6_espresso.png"),
    color: "#FBE9E7",
    textColor: "#D84315",
  },
  {
    id: 7,
    name: "わたあめ脳",
    type: "自由発想クリエイティブ型",
    description: "思考が自由に広がるアイデア型。",
    strengths: "発想力 / 柔軟性",
    weaknesses: "実行力が弱い",
    environment: "企画 / デザイン",
    imageUrl: require("@/assets/characters/type_7_candyFloss.png"),
    color: "#F1F8E9",
    textColor: "#558B2F",
  },
  {
    id: 8,
    name: "ラーメン脳",
    type: "情熱突進アクション型",
    description: "やると決めたら一気に突き進む行動型。",
    strengths: "情熱 / 行動力",
    weaknesses: "衝動性",
    environment: "営業 / 起業",
    imageUrl: require("@/assets/characters/type_8_ramen.png"),
    color: "#FFEBEE",
    textColor: "#C62828",
  },
  {
    id: 9,
    name: "チョコレート脳",
    type: "報酬モチベーション型",
    description: "楽しさやご褒美でやる気が上がるタイプ。",
    strengths: "モチベーション力",
    weaknesses: "興味がなくなると動けない",
    environment: "自由度の高い仕事",
    imageUrl: require("@/assets/characters/type_9_chocolate.png"),
    color: "#EFEBE9",
    textColor: "#4E342E",
  },
  {
    id: 10,
    name: "キャラメル脳",
    type: "深掘り没頭型",
    description: "一度集中すると深くハマる。",
    strengths: "深い集中",
    weaknesses: "切り替えが苦手",
    environment: "研究 / 開発",
    imageUrl: require("@/assets/characters/type_10_caramel.png"),
    color: "#FFF3E0",
    textColor: "#E65100",
  },
  {
    id: 11,
    name: "ポテトチップス脳",
    type: "刺激追求チャレンジ型",
    description: "新しい刺激を求めるタイプ。",
    strengths: "好奇心 / 挑戦力",
    weaknesses: "飽きやすい",
    environment: "新規事業",
    imageUrl: require("@/assets/characters/type_11_potatoChips.png"),
    color: "#E0F2F1",
    textColor: "#00695C",
  },
  {
    id: 12,
    name: "ハチミツ脳",
    type: "協力共感サポート型",
    description: "人との関係性で力を発揮する。",
    strengths: "協調性 / サポート力",
    weaknesses: "一人作業が苦手",
    environment: "チーム仕事",
    imageUrl: require("@/assets/characters/type_12_honey.png"),
    color: "#FFF9C4",
    textColor: "#F57F17",
  },
];

/**
 * IDからADHDタイプを取得
 */
export function getADHDTypeById(id: number): ADHDType | undefined {
  return ADHD_TYPES_MASTER.find((type) => type.id === id);
}

/**
 * すべてのADHDタイプを取得
 */
export function getAllADHDTypes(): ADHDType[] {
  return ADHD_TYPES_MASTER;
}
