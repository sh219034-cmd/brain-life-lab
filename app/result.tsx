import { ScrollView, Text, View, TouchableOpacity, Image, Share, Linking } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useQuiz } from "@/lib/quiz-context";
import { getADHDTypeById } from "@/lib/adhd-types-master";
import { calculateScores, generateResult, mapTraitsToTypeId } from "@/lib/quiz-data-v2";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

const REDIRECT_URL = "https://lin.ee/bIms4B5";

// 特性名の日本語マッピング
const TRAIT_NAMES: Record<string, string> = {
  ideation: "発想拡散",
  deepFocus: "深掘り集中",
  impulse: "衝動行動",
  deadline: "締切覚醒",
  empathy: "共感感受",
  reward: "報酬動機",
};

export default function ResultScreen() {
  const router = useRouter();
  const { state, dispatch } = useQuiz();
  const [isInitialized, setIsInitialized] = React.useState(false);

  // ページ直接アクセス時にダミーデータで初期化
  React.useEffect(() => {
    if (!state.result) {
      // ダミーの診断結果を生成（全て「とても当てはまる」を選択した場合）
      const dummyAnswers = Array(18).fill(5);
      const scores = calculateScores(dummyAnswers);
      const quizResult = generateResult(scores);
      const typeId = mapTraitsToTypeId(quizResult);
      // 状態を直接更新（ページ直接アクセス時のみ）
      dispatch({
        type: 'SHOW_RESULT',
      });
      setIsInitialized(true);
    } else {
      setIsInitialized(true);
    }
  }, [dispatch]);

  if (!isInitialized || !state.result) {
    return (
      <ScreenContainer>
        <View className="flex-1 items-center justify-center">
          <Text className="text-foreground">結果を読み込み中...</Text>
        </View>
      </ScreenContainer>
    );
  }

  const adhdType = getADHDTypeById((state.result as any).typeId);

  if (!adhdType) {
    return (
      <ScreenContainer>
        <View className="flex-1 items-center justify-center">
          <Text className="text-foreground">診断結果が見つかりません</Text>
        </View>
      </ScreenContainer>
    );
  }

  const handleGetGuide = () => {
    Linking.openURL(REDIRECT_URL);
  };

  const shareText = `私は「${adhdType.name}」でした!\n\nあなたのADHD脳タイプも診断してみて👇\n\nhttps://brain-life-lab.com\n\n#ADHD脳タイプ #脳と人生の研究所 #ADHD診断`;

  const handleShare = async () => {
    try {
      await Share.share({
        message: shareText,
        url: "https://brain-life-lab.com",
        title: adhdType.name,
      });
    } catch (error) {
      console.error("Share error:", error);
    }
  };

  const handleRetakeDiagnosis = () => {
    dispatch({ type: 'RESET_QUIZ' });
    router.push('./');
  };

  const handleViewTypeList = () => {
    router.push('./');
  };

  // 補足傾向の名前を取得
  const supplementaryTraitName = TRAIT_NAMES[(state.result as any).secondaryTrait] || "";
  
  // 隠れ特性の脳タイプ名を取得
  const getHiddenTypeName = () => {
    const secondaryTrait = (state.result as any).secondaryTrait;
    const primaryTrait = (state.result as any).primaryTrait;
    
    if (!secondaryTrait) return "";
    
    // 主タイプと同じ特性は除外
    if (secondaryTrait === primaryTrait) return "";
    
    // 2番目の特性から脳タイプを決定
    if (secondaryTrait === "ideation") {
      return primaryTrait === "deepFocus" ? "自由発想クリエイティブ脳" : "創造の泉脳";
    }
    
    if (secondaryTrait === "deepFocus") {
      return primaryTrait === "ideation" ? "深掘り没頭脳" : "思考の渦脳";
    }
    
    if (secondaryTrait === "impulse") {
      return primaryTrait === "reward" ? "刺激追求チャレンジ脳" : "情熱突進アクション脳";
    }
    
    if (secondaryTrait === "deadline") {
      return primaryTrait === "deepFocus" ? "ロケットスタート脳" : "瞬発力の鬼脳";
    }
    
    if (secondaryTrait === "empathy") {
      return primaryTrait === "reward" ? "共感センサー脳" : "協力共感サポート脳";
    }
    
    if (secondaryTrait === "reward") {
      return primaryTrait === "empathy" ? "波乗り脳" : "報酬モチベーション脳";
    }
    
    return "";
  };
  
  const hiddenTypeName = getHiddenTypeName();

  // 特徴を配列に変換
  const characteristics = adhdType.description.split(" / ").filter(c => c.trim());

  // 強みを配列に変換
  const strengths = adhdType.strengths.split(" / ").filter(s => s.trim());

  // 弱みを配列に変換
  const weaknesses = adhdType.weaknesses.split(" / ").filter(w => w.trim());

  // 向いている環境を配列に変換
  const suitableJobs = adhdType.environment.split(" / ").filter(j => j.trim());

  // 特性スコアを計算
  const scores = (state.result as any)?.scores || {} as any;
  
  // 合計スコアを計算
  const totalScore = (Object.values(scores) as number[]).reduce((a: number, b: number) => a + b, 0) || 1;
  
  // 各特性の％を計算
  const traitPercentages = {
    ideation: totalScore > 0 ? Math.round(((scores.ideation || 0) / totalScore) * 100) : 0,
    deepFocus: totalScore > 0 ? Math.round(((scores.deepFocus || 0) / totalScore) * 100) : 0,
    impulse: totalScore > 0 ? Math.round(((scores.impulse || 0) / totalScore) * 100) : 0,
    deadline: totalScore > 0 ? Math.round(((scores.deadline || 0) / totalScore) * 100) : 0,
    empathy: totalScore > 0 ? Math.round(((scores.empathy || 0) / totalScore) * 100) : 0,
    reward: totalScore > 0 ? Math.round(((scores.reward || 0) / totalScore) * 100) : 0,
  };

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}>
        {/* Result Summary Card */}
        <View className="mx-4 mt-5 p-6 rounded-2xl" style={{ backgroundColor: adhdType.color }}>
          <View className="items-center gap-3">
            <Text className="text-xs" style={{ color: adhdType.textColor }}>
              診断結果
            </Text>
            <Image
              source={typeof adhdType.imageUrl === 'string' ? { uri: adhdType.imageUrl } : adhdType.imageUrl}
              className="w-24 h-24 rounded-full"
            />
            <Text className="text-2xl font-bold text-center" style={{ color: adhdType.textColor }}>
              {adhdType.name}
            </Text>
            <Text className="text-base text-center" style={{ color: adhdType.textColor }}>
              {adhdType.catchphrase}
            </Text>
            {hiddenTypeName && (
              <View className="mt-3 pt-3 border-t w-full" style={{ borderTopColor: adhdType.textColor }}>
                <Text className="text-xs text-center mt-2" style={{ color: adhdType.textColor }}>
                  隠れ特性
                </Text>
                <Text className="text-sm font-semibold text-center mt-2" style={{ color: adhdType.textColor }}>
                  {hiddenTypeName}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Trait Balance Section */}
        <View className="mx-4 mt-8 p-6 bg-white rounded-2xl">
          <Text className="text-sm font-bold text-foreground mb-4">脳の特性バランス</Text>
          <View className="gap-3">
            <View>
              <View className="flex-row justify-between mb-1">
                <Text className="text-xs text-foreground">発想拡散</Text>
                <Text className="text-xs font-bold text-foreground">{traitPercentages.ideation}%</Text>
              </View>
              <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <View className="h-full bg-blue-500" style={{ width: `${traitPercentages.ideation}%` }} />
              </View>
            </View>
            <View>
              <View className="flex-row justify-between mb-1">
                <Text className="text-xs text-foreground">深掘り集中</Text>
                <Text className="text-xs font-bold text-foreground">{traitPercentages.deepFocus}%</Text>
              </View>
              <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <View className="h-full bg-blue-500" style={{ width: `${traitPercentages.deepFocus}%` }} />
              </View>
            </View>
            <View>
              <View className="flex-row justify-between mb-1">
                <Text className="text-xs text-foreground">衝動行動</Text>
                <Text className="text-xs font-bold text-foreground">{traitPercentages.impulse}%</Text>
              </View>
              <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <View className="h-full bg-blue-500" style={{ width: `${traitPercentages.impulse}%` }} />
              </View>
            </View>
            <View>
              <View className="flex-row justify-between mb-1">
                <Text className="text-xs text-foreground">締切覚醒</Text>
                <Text className="text-xs font-bold text-foreground">{traitPercentages.deadline}%</Text>
              </View>
              <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <View className="h-full bg-blue-500" style={{ width: `${traitPercentages.deadline}%` }} />
              </View>
            </View>
            <View>
              <View className="flex-row justify-between mb-1">
                <Text className="text-xs text-foreground">共感感受</Text>
                <Text className="text-xs font-bold text-foreground">{traitPercentages.empathy}%</Text>
              </View>
              <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <View className="h-full bg-blue-500" style={{ width: `${traitPercentages.empathy}%` }} />
              </View>
            </View>
            <View>
              <View className="flex-row justify-between mb-1">
                <Text className="text-xs text-foreground">報酬動機</Text>
                <Text className="text-xs font-bold text-foreground">{traitPercentages.reward}%</Text>
              </View>
              <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <View className="h-full bg-blue-500" style={{ width: `${traitPercentages.reward}%` }} />
              </View>
            </View>
          </View>
        </View>

        {/* Characteristics Section - Details Start */}
        <View className="mx-4 mt-5 p-6 bg-white rounded-2xl">
          <Text className="text-sm font-bold text-foreground mb-3">特徴</Text>
          <View className="gap-2">
            {characteristics.map((char, index) => (
              <Text key={index} className="text-sm text-foreground leading-relaxed">
                • {char}
              </Text>
            ))}
          </View>
        </View>

        {/* WMSM Section */}
        <View className="mx-4 mt-5 p-6 bg-white rounded-2xl">
          <Text className="text-sm font-bold text-foreground mb-3">脳の構造</Text>
          <Text className="text-sm text-foreground leading-relaxed mb-3">
            {adhdType.workingMemoryModel}
          </Text>
        </View>

        {/* MBM Section */}
        <View className="mx-4 mt-5 p-6 bg-white rounded-2xl">
          <Text className="text-sm font-bold text-foreground mb-3">行動パターン</Text>
          <Text className="text-sm text-foreground leading-relaxed">
            {adhdType.behaviorMappingModel}
          </Text>
        </View>

        {/* Strengths Section */}
        <View className="mx-4 mt-5 p-6 bg-white rounded-2xl">
          <Text className="text-sm font-bold text-foreground mb-3">強み</Text>
          <View className="gap-2">
            {strengths.map((strength, index) => (
              <Text key={index} className="text-sm text-foreground leading-relaxed">
                • {strength}
              </Text>
            ))}
          </View>
        </View>

        {/* Weaknesses Section */}
        <View className="mx-4 mt-5 p-6 bg-white rounded-2xl">
          <Text className="text-sm font-bold text-foreground mb-3">弱み</Text>
          <View className="gap-2">
            {weaknesses.map((weakness, index) => (
              <Text key={index} className="text-sm text-foreground leading-relaxed">
                • {weakness}
              </Text>
            ))}
          </View>
        </View>

        {/* PPM Section */}
        <View className="mx-4 mt-5 p-6 bg-white rounded-2xl">
          <Text className="text-sm font-bold text-foreground mb-3">情報処理プロセス</Text>
          <Text className="text-sm text-foreground leading-relaxed mb-3">
            {adhdType.processPassModel}
          </Text>
        </View>

        {/* Social Gap Section */}
        <View className="mx-4 mt-5 p-6 bg-white rounded-2xl">
          <Text className="text-sm font-bold text-foreground mb-3">社会とのズレ</Text>
          <Text className="text-sm text-foreground leading-relaxed">
            {adhdType.socialGapExplanation}
          </Text>
        </View>

        {/* Suitable Environment Section */}
        <View className="mx-4 mt-5 p-6 bg-white rounded-2xl">
          <Text className="text-sm font-bold text-foreground mb-3">向いている環境</Text>
          <View className="gap-2">
            {suitableJobs.map((job, index) => (
              <Text key={index} className="text-sm text-foreground leading-relaxed">
                • {job}
              </Text>
            ))}
          </View>
        </View>

        {/* Compatibility Section */}
        <View className="mx-4 mt-5 p-6 bg-white rounded-2xl">
          <Text className="text-sm font-bold text-foreground mb-3">相性診断</Text>
          <View className="gap-3">
            <View>
              <Text className="text-xs font-bold text-foreground mb-1">◎ 相性最高</Text>
              <Text className="text-sm text-foreground">{adhdType.bestCompatibility}</Text>
            </View>
            <View>
              <Text className="text-xs font-bold text-foreground mb-1">○ 相性良い</Text>
              <Text className="text-sm text-foreground">{adhdType.goodCompatibility}</Text>
            </View>
            <View>
              <Text className="text-xs font-bold text-foreground mb-1">△ 衝突しやすい</Text>
              <Text className="text-sm text-foreground">{adhdType.conflictingCompatibility}</Text>
            </View>
          </View>
        </View>

        {/* Friend Comparison Section */}
        <View className="mx-4 mt-5 gap-3">
          <TouchableOpacity
            onPress={handleViewTypeList}
            className="bg-gray-100 px-4 py-3 rounded-lg items-center"
          >
            <Text className="text-foreground font-semibold">友達にも診断してもらう</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleShare}
            className="bg-gray-100 px-4 py-3 rounded-lg items-center"
          >
            <Text className="text-foreground font-semibold">この結果をシェアする</Text>
          </TouchableOpacity>
        </View>

        {/* Special Offer Section - Premium CTA */}
        <View className="mx-4 mt-8 p-8 rounded-2xl" style={{ backgroundColor: '#151515' }}>
          {/* Title */}
          <Text className="text-lg font-bold text-center mb-4" style={{ color: '#D4AF37' }}>
            診断結果の「本当の意味」
          </Text>
          
          {/* Crown Decoration */}
          <View className="items-center mb-6">
            <View className="flex-row items-center gap-3">
              <Text style={{ color: '#D4AF37', fontSize: 12 }}>─────────</Text>
              <View style={{ width: 24, height: 24, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 20, color: '#D4AF37' }}>👑</Text>
              </View>
              <Text style={{ color: '#D4AF37', fontSize: 12 }}>─────────</Text>
            </View>
          </View>
          
          {/* Body Text */}
          <Text className="text-xs text-center mb-6" style={{ color: '#E5E5E5', lineHeight: 22 }}>
            この脳タイプ診断は"あえて"{"\n"}親しみやすい形で作成しています。
          </Text>
          <Text className="text-xs text-center mb-6" style={{ color: '#E5E5E5', lineHeight: 22 }}>
            タイプ別の完全解説書では、{"\n"}ネットに散乱している記事や{"\n"}誰かが書いた考察とは次元が違う
          </Text>
          <Text className="text-xs text-center mb-6" style={{ color: '#E5E5E5', lineHeight: 22 }}>
            「脳と人生の研究所」ならではの{"\n"}圧倒的な情報量と解像度を提供します。
          </Text>
          
          {/* CTA Button */}
          <TouchableOpacity
            onPress={handleGetGuide}
            className="px-6 py-3 rounded-lg items-center"
            style={{ backgroundColor: '#D4AF37' }}
          >
            <Text className="font-semibold" style={{ color: '#000000' }}>
              タイプ別完全解説書を受け取る
            </Text>
          </TouchableOpacity>
        </View>

        {/* Retake Diagnosis Section */}
        <View className="mx-4 mt-5 p-6 bg-white rounded-2xl">
          <TouchableOpacity
            onPress={handleRetakeDiagnosis}
            className="px-4 py-3 rounded-lg items-center"
          >
            <Text className="text-foreground font-semibold">脳タイプ一覧を見る</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
