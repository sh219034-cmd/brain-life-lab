/**
 * ADHD5タイプの食べ物キャラクター定義
 */

export interface ADHDCharacter {
  id: string;
  type: string; // 1-5
  name: string;
  foodName: string;
  description: string;
  color: string; // 背景色
  textColor: string; // テキスト色
  imageUrl: string; // キャラクター画像URL
}

export const ADHD_CHARACTERS: Record<string, ADHDCharacter> = {
  ADHD_1: {
    id: "ADHD_1",
    type: "1",
    name: "ポップコーン脳",
    foodName: "ポップコーン",
    description: "思考がポンポン弾ける、アイデア型。ひらめきと集中力で素晴らしい成果を生み出します。",
    color: "#FFE4B5",
    textColor: "#8B4513",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663375747824/HwoL27jJaycCyvmiDAT9K2/adhd_1_popcorn-JGXXW58vQEarZaywGEYf5b.webp",
  },
  ADHD_2: {
    id: "ADHD_2",
    type: "2",
    name: "溶けるアイス脳",
    foodName: "アイスクリーム",
    description: "気が散りやすい、複雑な思考の持ち主。深い思考力を持つ一方で、決断に時間がかかることがあります。",
    color: "#E0FFFF",
    textColor: "#006666",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663375747824/HwoL27jJaycCyvmiDAT9K2/adhd_2_icecream-asfPuCGrfpuG8AnS4cJUpn.webp",
  },
  ADHD_3: {
    id: "ADHD_3",
    type: "3",
    name: "コーヒー脳",
    foodName: "コーヒー",
    description: "覚醒しないと動けない。爆発的な行動と静寂が繰り返されます。",
    color: "#D2B48C",
    textColor: "#654321",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663375747824/HwoL27jJaycCyvmiDAT9K2/adhd_3_coffee-Wn6D4pK5wGWB4Wc6J2EVHU.webp",
  },
  ADHD_4: {
    id: "ADHD_4",
    type: "4",
    name: "冷凍ピザ脳",
    foodName: "冷凍ピザ",
    description: "温まるまで遅い。でも動き出すと早い。計画は立てるが、実行に移すのが苦手です。",
    color: "#FFE4E1",
    textColor: "#8B0000",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663375747824/HwoL27jJaycCyvmiDAT9K2/adhd_4_frozenPizza-CekPHwvNJXEGfXuoiFEtRZ.webp",
  },
  ADHD_5: {
    id: "ADHD_5",
    type: "5",
    name: "マシュマロ脳",
    foodName: "マシュマロ",
    description: "優しい、でも流されやすい。人間関係で疲れやすい、敏感なタイプです。",
    color: "#FFF0F5",
    textColor: "#8B008B",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663375747824/HwoL27jJaycCyvmiDAT9K2/adhd_5_marshmallow-neLqtDFxx2CF4c38eV4szs.webp",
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
