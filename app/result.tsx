import { ScrollView, Text, View, TouchableOpacity, Image, Share, Linking } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useQuiz } from "@/lib/quiz-context";
import { getADHDTypeById } from "@/lib/adhd-types-master";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

const REDIRECT_URL = "https://lin.ee/bIms4B5";

export default function ResultScreen() {
  const router = useRouter();
  const { state, dispatch } = useQuiz();

  if (!state.result) {
    return (
      <ScreenContainer>
        <View className="flex-1 items-center justify-center">
          <Text className="text-foreground">結果を読み込み中...</Text>
        </View>
      </ScreenContainer>
    );
  }

  const adhdType = getADHDTypeById(parseInt(state.result.adhdTypeId, 10));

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

  const handleShareX = async () => {
    try {
      const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
      await Linking.openURL(xUrl);
    } catch (error) {
      console.error("X share error:", error);
    }
  };

  const handleShareLine = async () => {
    try {
      const lineUrl = `line://msg/text/${encodeURIComponent(shareText)}`;
      await Linking.openURL(lineUrl);
    } catch (error) {
      console.error("LINE share error:", error);
    }
  };

  const handleShareInstagram = async () => {
    try {
      const igUrl = `instagram://story-camera`;
      await Linking.openURL(igUrl);
    } catch (error) {
      console.error("Instagram share error:", error);
    }
  };

  const handleShare = async () => {
    try {
      const message = `私は「${adhdType.name}」でした!\n\nあなたのADHD脳タイプを診断してみて👇`;

      await Share.share({
        message,
        url: "https://brain-life-lab.com",
        title: "脳と人生の研究所 診断結果",
      });
    } catch (error) {
      console.error("Share error:", error);
    }
  };

  const handleReset = () => {
    dispatch({ type: "RESET_QUIZ" });
    router.replace("./" as any);
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* ===== RESULT SUMMARY CARD (Top Section) ===== */}
        <View
          className="rounded-b-3xl p-8 shadow-lg mb-6 mt-0"
          style={{ backgroundColor: adhdType.color }}
        >
          {/* Badge */}
          <View className="self-center mb-6">
            <View className="bg-sub-accent rounded-full px-4 py-2">
              <Text className="text-xs font-bold" style={{ color: adhdType.textColor }}>
                診断結果
              </Text>
            </View>
          </View>

          {/* ===== 1. Character Image ===== */}
          <View className="self-center mb-6">
            <Image
              source={adhdType.imageUrl}
              style={{
                width: 180,
                height: 180,
                borderRadius: 20,
              }}
              resizeMode="contain"
            />
          </View>

          {/* ===== 2. Brain Type Name & 3. Catchphrase ===== */}
          <View className="items-center mb-8">
            <Text
              className="text-4xl font-bold text-center mb-3 leading-tight"
              style={{ color: adhdType.textColor }}
            >
              {adhdType.name}
            </Text>
            <Text
              className="text-base text-center italic leading-relaxed"
              style={{ color: adhdType.textColor, opacity: 0.85 }}
            >
              「{adhdType.catchphrase}」
            </Text>
          </View>

          {/* ===== Population Percentage ===== */}
          <View className="rounded-2xl p-5 items-center" style={{ backgroundColor: `${adhdType.color}50` }}>
            <Text className="text-xs font-bold mb-2" style={{ color: adhdType.textColor }}>
              人口割合
            </Text>
            <Text className="text-3xl font-bold mb-2" style={{ color: adhdType.textColor }}>
              約{adhdType.populationPercentage}%
            </Text>
            <Text className="text-xs text-center" style={{ color: adhdType.textColor, opacity: 0.75 }}>
              日本人口の約{adhdType.populationPercentage}%がこのタイプです
            </Text>
          </View>
        </View>

        {/* ===== DETAIL SECTIONS (White Background) ===== */}
        <View className="px-6 pb-6 gap-5">
          {/* ===== 5. Characteristics ===== */}
          <View className="rounded-2xl p-6 bg-white shadow-sm">
            <Text className="text-sm font-bold mb-3 text-foreground">
              特徴
            </Text>
            <Text className="text-sm leading-relaxed text-foreground" style={{ lineHeight: 24 }}>
              {adhdType.description}
            </Text>
          </View>

          {/* ===== Working Memory Structure Model ===== */}
          <View className="rounded-2xl p-6 bg-white shadow-sm">
            <Text className="text-sm font-bold mb-3 text-foreground">
              脳の構造（WMSM）
            </Text>
            <Text className="text-sm leading-relaxed text-foreground" style={{ lineHeight: 24 }}>
              {adhdType.workingMemoryModel}
            </Text>
          </View>

          {/* ===== Behavior Mapping Model ===== */}
          <View className="rounded-2xl p-6 bg-white shadow-sm">
            <Text className="text-sm font-bold mb-3 text-foreground">
              行動パターン（MBM）
            </Text>
            <Text className="text-sm leading-relaxed text-foreground" style={{ lineHeight: 24 }}>
              {adhdType.behaviorMappingModel}
            </Text>
          </View>

          {/* ===== 6. Strengths ===== */}
          <View className="rounded-2xl p-6 bg-white shadow-sm">
            <Text className="text-sm font-bold mb-4 text-foreground">
              強み
            </Text>
            <Text className="text-sm leading-relaxed text-foreground" style={{ lineHeight: 24 }}>
              {adhdType.strengths}
            </Text>
          </View>

          {/* ===== 7. Weaknesses ===== */}
          <View className="rounded-2xl p-6 bg-white shadow-sm">
            <Text className="text-sm font-bold mb-4 text-foreground">
              弱み
            </Text>
            <Text className="text-sm leading-relaxed text-foreground" style={{ lineHeight: 24 }}>
              {adhdType.weaknesses}
            </Text>
          </View>

          {/* ===== Process Pass Model ===== */}
          <View className="rounded-2xl p-6 bg-white shadow-sm">
            <Text className="text-sm font-bold mb-3 text-foreground">
              情報処理プロセス（PPM）
            </Text>
            <Text className="text-sm leading-relaxed text-foreground" style={{ lineHeight: 24 }}>
              {adhdType.processPassModel}
            </Text>
          </View>

          {/* ===== Social Gap Explanation ===== */}
          <View className="rounded-2xl p-6 bg-white shadow-sm">
            <Text className="text-sm font-bold mb-3 text-foreground">
              社会とのズレ
            </Text>
            <Text className="text-sm leading-relaxed text-foreground" style={{ lineHeight: 24 }}>
              {adhdType.socialGapExplanation}
            </Text>
          </View>

          {/* ===== 8. Suitable Environment ===== */}
          <View className="rounded-2xl p-6 bg-white shadow-sm">
            <Text className="text-sm font-bold mb-4 text-foreground">
              向いてる環境
            </Text>
            <Text className="text-sm leading-relaxed text-foreground" style={{ lineHeight: 24 }}>
              {adhdType.environment}
            </Text>
          </View>

          {/* ===== Compatibility Section ===== */}
          <View className="rounded-2xl p-6 bg-white shadow-sm">
            <Text className="text-sm font-bold mb-5 text-foreground">
              相性診断
            </Text>
            <View className="mb-5 pb-5 border-b border-gray-100">
              <Text className="text-xs font-semibold mb-2 text-foreground">
                最高の相性
              </Text>
              <Text className="text-sm leading-relaxed text-foreground" style={{ lineHeight: 22 }}>
                {adhdType.bestCompatibility}
              </Text>
            </View>
            <View className="mb-5 pb-5 border-b border-gray-100">
              <Text className="text-xs font-semibold mb-2 text-foreground">
                良好な相性
              </Text>
              <Text className="text-sm leading-relaxed text-foreground" style={{ lineHeight: 22 }}>
                {adhdType.goodCompatibility}
              </Text>
            </View>
            <View>
              <Text className="text-xs font-semibold mb-2 text-foreground">
                相性が難しい
              </Text>
              <Text className="text-sm leading-relaxed text-foreground" style={{ lineHeight: 22 }}>
                {adhdType.conflictingCompatibility}
              </Text>
            </View>
          </View>

          {/* Blur Box with CTA */}
          <View className="rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 p-8 items-center justify-center border border-blue-100">
            <Text className="font-bold text-base mb-3 text-center text-foreground">
              特典配布中
            </Text>
            <Text className="text-sm text-foreground text-center mb-6 px-4 leading-relaxed">
              あなたのタイプに合わせた{"\n"}「人生攻略マニュアル」の続きを公開
            </Text>
            <TouchableOpacity
              onPress={handleGetGuide}
              className="w-4/5 bg-gradient-to-r from-accent to-purple-400 rounded-full py-3 px-6 shadow-md"
            >
              <Text className="text-white text-center font-bold text-sm">
                タイプ別攻略ガイドを受け取る
              </Text>
            </TouchableOpacity>
          </View>

          {/* ===== SHARE SECTION ===== */}
          <View className="rounded-2xl bg-white p-8 items-center shadow-sm">
            <Text className="text-base font-bold text-foreground text-center mb-6">
              結果をシェアする
            </Text>
            <View className="flex-row gap-5 mb-2 justify-center items-center">
              {/* X Button */}
              <TouchableOpacity
                onPress={handleShareX}
                style={{
                  backgroundColor: '#111111',
                  borderRadius: 50,
                  width: 56,
                  height: 56,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <MaterialIcons name="close" size={28} color="white" />
              </TouchableOpacity>

              {/* LINE Button */}
              <TouchableOpacity
                onPress={handleShareLine}
                style={{
                  backgroundColor: '#06C755',
                  borderRadius: 50,
                  width: 56,
                  height: 56,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <MaterialIcons name="chat-bubble" size={28} color="white" />
              </TouchableOpacity>

              {/* Instagram Button */}
              <TouchableOpacity
                onPress={handleShareInstagram}
                style={{
                  backgroundColor: '#E1306C',
                  borderRadius: 50,
                  width: 56,
                  height: 56,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <MaterialIcons name="photo-camera" size={28} color="white" />
              </TouchableOpacity>
            </View>
          </View>

          {/* ===== 10. Next Navigation Button ===== */}
          <View className="rounded-2xl bg-white p-6 shadow-sm mb-6">
            <TouchableOpacity
              onPress={handleReset}
              className="bg-gray-100 rounded-full py-4 px-6"
            >
              <Text className="text-foreground text-center font-semibold text-base">
                もう一度診断する
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ===== DISCLAIMER ===== */}
        <View className="px-6 pb-8">
          <View className="bg-white rounded-2xl p-5 border border-border">
            <Text className="text-xs text-muted text-center leading-relaxed">
              ※本診断は自己理解のためのコンテンツであり、医療上の診断を行うものではありません。
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
