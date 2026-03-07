#!/usr/bin/env python3
"""
80個のキャラクターアバター画像を生成するスクリプト
ADHD5タイプ × MBTI16タイプ = 80パターン
"""

import json
import os
from pathlib import Path

# キャラクター定義
CHARACTERS = {
    # ADHD_1: 過集中クリエイター型
    "ADHD_1_ENFP": {
        "name": "ひらめき冒険家",
        "description": "直感と情熱で新しい世界を切り開く、予測不可能なクリエイター",
        "color": "#FFD93D",
        "traits": ["creative", "energetic", "spontaneous", "optimistic"],
        "style": "A vibrant, colorful character with wild, flowing hair and bright eyes, wearing creative, artistic clothing. Surrounded by lightbulbs and sparkles. Expressive and full of energy.",
    },
    "ADHD_1_ENFJ": {
        "name": "カリスマ起業家",
        "description": "人を巻き込んで大きなプロジェクトを推し進める、情熱的なリーダー",
        "color": "#FF6B6B",
        "traits": ["charismatic", "leader", "passionate", "ambitious"],
        "style": "A confident, charismatic character with a warm smile and commanding presence. Wearing business-casual attire with a cape or flowing garment. Surrounded by people or team symbols.",
    },
    "ADHD_1_ENTJ": {
        "name": "戦略的イノベーター",
        "description": "大局を見据え、効率的に目標を達成する野心的な実行者",
        "color": "#4D96FF",
        "traits": ["strategic", "ambitious", "efficient", "innovative"],
        "style": "A sharp, focused character with determined eyes and strategic posture. Wearing professional attire with elements of innovation (gears, blueprints). Surrounded by charts or strategic symbols.",
    },
    "ADHD_1_ENTP": {
        "name": "議論好きな発明家",
        "description": "新しいアイデアを次々と生み出し、議論を通じて深める思想家",
        "color": "#95E1D3",
        "traits": ["inventive", "curious", "intellectual", "debater"],
        "style": "An intelligent character with curious eyes and animated expression. Surrounded by question marks, ideas, and debate symbols. Wearing casual, creative clothing with tech elements.",
    },
    "ADHD_1_ESFP": {
        "name": "エンターテイナー",
        "description": "その瞬間を最大限に楽しみ、周囲を巻き込む陽気なパフォーマー",
        "color": "#F38181",
        "traits": ["entertaining", "joyful", "spontaneous", "social"],
        "style": "A playful, expressive character with a big smile and dynamic pose. Wearing colorful, flashy clothing. Surrounded by music notes, stars, and party elements.",
    },
    "ADHD_1_ESFJ": {
        "name": "献身的な応援者",
        "description": "人間関係を大切にし、チームを支える温かいサポーター",
        "color": "#AA96DA",
        "traits": ["supportive", "warm", "loyal", "caring"],
        "style": "A warm, friendly character with a kind smile and open posture. Wearing comfortable, approachable clothing. Surrounded by hearts, helping hands, and team symbols.",
    },
    "ADHD_1_ESTJ": {
        "name": "実行力のある管理者",
        "description": "秩序と効率を重視し、責任を持って組織を動かす指揮官",
        "color": "#5F9EA0",
        "traits": ["organized", "responsible", "efficient", "leader"],
        "style": "A structured, organized character with a professional appearance. Wearing formal attire with organizational symbols (folders, schedules). Surrounded by order and structure elements.",
    },
    "ADHD_1_ESTP": {
        "name": "大胆な実行者",
        "description": "リスクを恐れず、その場の判断で素早く行動する冒険好き",
        "color": "#FF8C42",
        "traits": ["bold", "adventurous", "quick", "risk-taker"],
        "style": "An action-oriented character with a bold expression and dynamic pose. Wearing adventurous, practical clothing. Surrounded by action symbols, flames, and movement.",
    },
    "ADHD_1_INFP": {
        "name": "理想主義的な創作者",
        "description": "内なる価値観を大切にし、深い意味のある作品を生み出す",
        "color": "#C7CEEA",
        "traits": ["idealistic", "creative", "introspective", "artistic"],
        "style": "A thoughtful, artistic character with dreamy eyes and creative aura. Wearing artistic, meaningful clothing. Surrounded by art, books, and inspirational symbols.",
    },
    "ADHD_1_INFJ": {
        "name": "洞察力のあるメンター",
        "description": "人の心を読み、深い共感を通じて成長を促す賢者",
        "color": "#B4A7D6",
        "traits": ["insightful", "empathetic", "wise", "mentor"],
        "style": "A wise, empathetic character with knowing eyes and calm presence. Wearing meaningful, elegant clothing. Surrounded by wisdom symbols, mentoring elements, and spiritual aura.",
    },
    "ADHD_1_INTJ": {
        "name": "独創的な戦略家",
        "description": "独自の視点で世界を分析し、革新的な道を切り開く",
        "color": "#2C3E50",
        "traits": ["analytical", "innovative", "independent", "strategic"],
        "style": "An intellectual character with piercing eyes and innovative aura. Wearing sophisticated, minimalist clothing. Surrounded by analytical symbols, innovation, and strategic elements.",
    },
    "ADHD_1_INTP": {
        "name": "探究心旺盛な理論家",
        "description": "深い思考を通じて複雑な問題を解き明かす知識人",
        "color": "#34495E",
        "traits": ["curious", "analytical", "theoretical", "intellectual"],
        "style": "A curious, thoughtful character with analytical eyes. Wearing casual, intellectual clothing. Surrounded by books, equations, and research symbols.",
    },
    "ADHD_1_ISFP": {
        "name": "感性豊かな職人",
        "description": "美しさと調和を求め、細部にこだわる芸術家",
        "color": "#F8B88B",
        "traits": ["artistic", "sensitive", "detail-oriented", "aesthetic"],
        "style": "A delicate, artistic character with sensitive eyes and graceful posture. Wearing beautiful, handcrafted clothing. Surrounded by art, beauty, and aesthetic elements.",
    },
    "ADHD_1_ISFJ": {
        "name": "献身的な守護者",
        "description": "細やかな気配りで周囲を支え、信頼を積み重ねる",
        "color": "#FADADD",
        "traits": ["caring", "loyal", "protective", "nurturing"],
        "style": "A caring, protective character with warm eyes and gentle posture. Wearing comfortable, protective clothing. Surrounded by care symbols, protection, and warmth.",
    },
    "ADHD_1_ISTJ": {
        "name": "責任感の強い実務家",
        "description": "堅実さと信頼性で組織の基盤を支える",
        "color": "#8B7355",
        "traits": ["responsible", "reliable", "practical", "grounded"],
        "style": "A reliable, grounded character with steady eyes and solid posture. Wearing practical, professional clothing. Surrounded by reliability symbols, stability, and foundation elements.",
    },
    "ADHD_1_ISTP": {
        "name": "論理的な問題解決者",
        "description": "冷静な分析で複雑な課題を効率的に解く",
        "color": "#6C7A89",
        "traits": ["logical", "practical", "problem-solver", "technical"],
        "style": "A logical, technical character with analytical eyes and practical posture. Wearing technical, practical clothing. Surrounded by tools, logic symbols, and problem-solving elements.",
    },
}

# 残りのキャラクターも同様に定義...
# ここでは簡略化のため、最初の16個のみ示しています

def generate_prompt(character_data):
    """キャラクター情報からプロンプトを生成"""
    name = character_data["name"]
    description = character_data["description"]
    color = character_data["color"]
    style = character_data["style"]
    
    prompt = f"""
Create a unique, memorable character avatar illustration for "{name}".
Character Concept: {description}
Visual Style: {style}
Primary Color: {color}
Art Style: Cute, expressive, anime-inspired character design
Format: Square avatar (1024x1024px)
Background: Transparent or matching the primary color theme
Ensure the character is distinctive, memorable, and reflects their personality traits.
"""
    return prompt.strip()

if __name__ == "__main__":
    # キャラクター情報をJSONで出力
    output = {
        "total_characters": len(CHARACTERS),
        "characters": CHARACTERS,
    }
    
    print(json.dumps(output, ensure_ascii=False, indent=2))
    
    # プロンプト生成のテスト
    print("\n=== Sample Prompts ===\n")
    for key, char_data in list(CHARACTERS.items())[:3]:
        print(f"Character: {key}")
        print(f"Name: {char_data['name']}")
        print(f"Prompt:\n{generate_prompt(char_data)}\n")
