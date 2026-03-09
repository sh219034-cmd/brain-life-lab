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

  // 特徴を配列に変換
  const characteristics = adhdType.description.split(" / ").filter(c => c.trim());

  // 強みを配列に変換
  const strengths = adhdType.strengths.split(" / ").filter(s => s.trim());

  // 弱みを配列に変換
  const weaknesses = adhdType.weaknesses.split(" / ").filter(w => w.trim());

  // 向いている環境を配列に変換
  const suitableJobs = adhdType.environment.split(" / ").filter(j => j.trim());

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}>
        {/* Result Summary Card */}
        <View
          className="rounded-b-3xl p-6 gap-4"
          style={{ backgroundColor: adhdType.color }}
        >
          <View className="items-center">
            <Image
              source={typeof adhdType.imageUrl === 'string' ? { uri: adhdType.imageUrl } : adhdType.imageUrl}
              className="w-24 h-24 rounded-full mb-4"
            />
            <Text className="text-3xl font-bold" style={{ color: adhdType.textColor }}>
              {adhdType.name}
            </Text>
            <Text className="text-base mt-2" style={{ color: adhdType.textColor }}>
              {adhdType.catchphrase}
            </Text>
            <View className="flex-row items-center gap-2 mt-3">
              <Text className="text-sm" style={{ color: adhdType.textColor }}>
                人口
              </Text>
              <Text className="text-lg font-bold" style={{ color: adhdType.textColor }}>
                約{adhdType.populationPercentage}%
              </Text>
            </View>
          </View>
        </View>

        {/* Supplementary Trait Section */}
        {supplementaryTraitName && (
          <View className="mx-4 mt-5 p-4 bg-white rounded-2xl border border-gray-200">
            <Text className="text-sm font-bold text-foreground mb-2">補足傾向</Text>
            <Text className="text-sm text-foreground">{supplementaryTraitName}</Text>
          </View>
        )}

        {/* Characteristics Section */}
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
              <Text className="text-xs font-bold text-green-600 mb-1">◎ 相性最高</Text>
              <Text className="text-sm text-foreground">{adhdType.bestCompatibility}</Text>
            </View>
            <View>
              <Text className="text-xs font-bold text-blue-600 mb-1">○ 相性良い</Text>
              <Text className="text-sm text-foreground">{adhdType.goodCompatibility}</Text>
            </View>
            <View>
              <Text className="text-xs font-bold text-orange-600 mb-1">△ 衝突しやすい</Text>
              <Text className="text-sm text-foreground">{adhdType.conflictingCompatibility}</Text>
            </View>
          </View>
        </View>

        {/* Friend Comparison Section */}
        <View className="mx-4 mt-5">
          <Text className="text-sm font-bold text-foreground mb-4">友達はどの脳?</Text>
          <View className="gap-3">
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
        </View>

        {/* Special Offer Section */}
        <View className="mx-4 mt-5 p-6 bg-pink-100 rounded-2xl">
          <Text className="text-sm font-bold text-foreground mb-4 text-center">ここまで読んだあなたへ</Text>
          <Text className="text-xs text-foreground mb-4" style={{ lineHeight: 22 }}>
            この脳タイプ診断はあえて親しみやすい形で作成しています。
          </Text>
          <Text className="text-xs text-foreground mb-4" style={{ lineHeight: 22 }}>
            タイプ別の完全解説書では、ネットに散乱している記事や誰かが書いた考察とは次元が違う、「脳と人生の研究所」ならではの圧倒的な情報量と解像度を提供します。
          </Text>
          <Text className="text-xs text-foreground mb-4" style={{ lineHeight: 22 }}>
            これはあなたの脳タイプの理解を深め、ADHDを攻略するための実用的な戦略レポートです。
          </Text>
          <TouchableOpacity
            onPress={handleGetGuide}
            className="bg-blue-500 px-4 py-3 rounded-lg items-center"
          >
            <Text className="text-white font-semibold">タイプ別完全解説書を受け取る</Text>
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
