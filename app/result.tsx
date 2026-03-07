import { ScrollView, Text, View, TouchableOpacity, Image, Share, Linking } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useQuiz } from "@/lib/quiz-context";
import { getADHDTypeById } from "@/lib/adhd-types-master";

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

  const handleShare = async () => {
    try {
      const message = `【脳と人生の研究所】診断結果：${adhdType.name}\n${adhdType.type}\n\n自分の脳の攻略法を知る。 #脳と人生の研究所 #ADHD脳診断`;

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
    <ScreenContainer containerClassName="bg-gradient-to-b from-background to-blue-50" className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Result Card */}
        <View
          className="rounded-3xl p-6 shadow-lg mb-8 mt-4"
          style={{ backgroundColor: adhdType.color }}
        >
          {/* Badge */}
          <View className="self-center mb-4">
            <View className="bg-sub-accent rounded-full px-4 py-2">
              <Text className="text-xs font-bold" style={{ color: adhdType.textColor }}>
                診断結果
              </Text>
            </View>
          </View>

          {/* Character Image */}
          <View className="self-center mb-6">
            <Image
              source={{ uri: adhdType.imageUrl }}
              style={{
                width: 180,
                height: 180,
                borderRadius: 20,
              }}
              resizeMode="contain"
            />
          </View>

          {/* Result Type - 2行表示 */}
          <View className="items-center mb-6">
            <Text
              className="text-3xl font-bold text-center mb-1 leading-relaxed"
              style={{ color: adhdType.textColor }}
            >
              {adhdType.name}
            </Text>
            <Text
              className="text-lg text-center leading-relaxed"
              style={{ color: adhdType.textColor }}
            >
              {adhdType.type}
            </Text>
          </View>

          {/* 特徴 */}
          <View className="rounded-2xl p-5 mb-6" style={{ backgroundColor: `${adhdType.color}40` }}>
            <Text className="text-xs font-bold mb-2" style={{ color: adhdType.textColor }}>
              特徴
            </Text>
            <Text className="text-sm leading-relaxed" style={{ color: adhdType.textColor }}>
              {adhdType.description}
            </Text>
          </View>

          {/* 強み */}
          <View className="rounded-2xl p-5 mb-6" style={{ backgroundColor: `${adhdType.color}40` }}>
            <Text className="text-xs font-bold mb-2" style={{ color: adhdType.textColor }}>
              強み
            </Text>
            <Text className="text-sm leading-relaxed" style={{ color: adhdType.textColor }}>
              {adhdType.strengths}
            </Text>
          </View>

          {/* 弱み */}
          <View className="rounded-2xl p-5 mb-6" style={{ backgroundColor: `${adhdType.color}40` }}>
            <Text className="text-xs font-bold mb-2" style={{ color: adhdType.textColor }}>
              弱み
            </Text>
            <Text className="text-sm leading-relaxed" style={{ color: adhdType.textColor }}>
              {adhdType.weaknesses}
            </Text>
          </View>

          {/* 向いてる環境 */}
          <View className="rounded-2xl p-5 mb-6" style={{ backgroundColor: `${adhdType.color}40` }}>
            <Text className="text-xs font-bold mb-2" style={{ color: adhdType.textColor }}>
              向いてる環境
            </Text>
            <Text className="text-sm leading-relaxed" style={{ color: adhdType.textColor }}>
              {adhdType.environment}
            </Text>
          </View>

          {/* Blur Box with CTA */}
          <View className="relative rounded-2xl overflow-hidden mb-6 bg-gray-100 p-6 items-center justify-center min-h-32">
            <View className="absolute inset-0 items-center justify-center bg-white bg-opacity-50">
              <Text className="font-bold text-sm mb-2 text-center">
                ＼ 特典配布中 ／
              </Text>
              <Text className="text-xs text-foreground text-center mb-4 px-4">
                あなたのタイプに合わせた{"\n"}「人生攻略マニュアル」の続きを公開
              </Text>
              <TouchableOpacity
                onPress={handleGetGuide}
                className="w-4/5 bg-gradient-to-r from-accent to-purple-400 rounded-full py-3 px-6"
              >
                <Text className="text-white text-center font-bold text-sm">
                  タイプ別攻略ガイドを受け取る
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Share Section */}
          <View className="border-t border-gray-200 pt-6">
            <Text className="text-xs text-muted text-center mb-3">
              結果をシェアして自己理解を深める
            </Text>
            <TouchableOpacity
              onPress={handleShare}
              className="bg-blue-400 rounded-full py-3 px-6"
            >
              <Text className="text-white text-center font-bold text-sm">
                Xでシェア
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Disclaimer */}
        <Text className="text-xs text-muted text-center mb-8 px-4">
          ※この診断は自己理解のヒントを提供するものであり、医学的診断に代わるものではありません。
        </Text>

        {/* Reset Button */}
        <TouchableOpacity
          onPress={handleReset}
          className="bg-gray-200 rounded-full py-3 px-6 mb-8"
        >
          <Text className="text-foreground text-center font-semibold">
            もう一度診断する
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </ScreenContainer>
  );
}
