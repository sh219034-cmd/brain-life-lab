/**
 * ADHD5タイプのキャラクター定義
 */

export interface ADHDCharacter {
  id: string;
  type: string; // 1-5
  name: string;
  description: string;
  color: string; // 背景色
  textColor: string; // テキスト色
  imageUrl: string; // キャラクター画像URL
}

export const ADHD_CHARACTERS: Record<string, ADHDCharacter> = {
  ADHD_1: {
    id: "ADHD_1",
    type: "1",
    name: "過集中クリエイター型",
    description: "直感と情熱で新しい世界を切り開く、予測不可能なクリエイター。ひらめきと集中力で素晴らしい成果を生み出します。",
    color: "#FFD93D",
    textColor: "#1a1a1a",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663375747824/HwoL27jJaycCyvmiDAT9K2/adhd_1_character-jmfwrFCxtQHKUwUnvguCqg.webp",
  },
  ADHD_2: {
    id: "ADHD_2",
    type: "2",
    name: "思考暴走型",
    description: "次々と浮かぶアイデアに翻弄される、複雑な思考の持ち主。深い思考力を持つ一方で、決断に時間がかかることがあります。",
    color: "#A8B5E8",
    textColor: "#ffffff",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663375747824/HwoL27jJaycCyvmiDAT9K2/adhd_2_character-eNypyWJtGzDw6D5SH8rJvi.webp",
  },
  ADHD_3: {
    id: "ADHD_3",
    type: "3",
    name: "エネルギー乱高下型",
    description: "やる気と無気力が交互にやってくる、波状のエネルギーを持つタイプ。爆発的な行動と静寂が繰り返されます。",
    color: "#FF8C42",
    textColor: "#ffffff",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663375747824/HwoL27jJaycCyvmiDAT9K2/adhd_3_character-NK6e4YK8G8rgJrPKk7rHeR.webp",
  },
  ADHD_4: {
    id: "ADHD_4",
    type: "4",
    name: "実行機能欠損型",
    description: "やりたいことは多いが、なかなか始められない。計画は立てるが、実行に移すのが苦手です。",
    color: "#8B7355",
    textColor: "#ffffff",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663375747824/HwoL27jJaycCyvmiDAT9K2/adhd_4_character-ghL4j4scm7sXBS5cGdBJQB.webp",
  },
  ADHD_5: {
    id: "ADHD_5",
    type: "5",
    name: "対人ストレス型",
    description: "人間関係で疲れやすい、敏感なタイプ。他人の反応に敏感で、深く傷つきやすい傾向があります。",
    color: "#C7CEEA",
    textColor: "#1a1a1a",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663375747824/HwoL27jJaycCyvmiDAT9K2/adhd_5_character-TXzTazSUBYsDSV5hwrtZU.webp",
  },
};

/**
 * ADHDタイプのキャラクターを取得
 */
export function getADHDCharacter(adhdType: string): ADHDCharacter | null {
  const key = `ADHD_${adhdType}`;
  return ADHD_CHARACTERS[key] || null;
}

/**
 * 全ADHDキャラクターを取得
 */
export function getAllADHDCharacters(): ADHDCharacter[] {
  return Object.values(ADHD_CHARACTERS);
}
