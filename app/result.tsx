import { ScrollView, Text, View, TouchableOpacity, Linking, Share, Image } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useQuiz } from "@/lib/quiz-context";
import { getADHDCharacter } from "@/lib/adhd-character-data";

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

  const handleGetGuide = () => {
    Linking.openURL(REDIRECT_URL);
  };

  const handleShare = async () => {
    try {
      if (!state.result) return;
      const resultText = `${character?.name || state.result.adhdType}`;
      const message = `【脳と人生の研究所】診断結果：${resultText}\n自分の脳の攻略法を知る。 #脳と人生の研究所 #ADHD脳診断`;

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

  const character = getADHDCharacter(state.result?.adhdTypeId);

  return (
    <ScreenContainer containerClassName="bg-gradient-to-b from-background to-blue-50" className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Result Card */}
        <View
          className="rounded-3xl p-6 shadow-lg mb-8 mt-4"
          style={{ backgroundColor: character?.color || "#ffffff" }}
        >
          {/* Badge */}
          <View className="self-center mb-4">
            <View className="bg-sub-accent rounded-full px-4 py-2">
              <Text className="text-xs font-bold" style={{ color: character?.textColor || "#11181C" }}>
                診断結果
              </Text>
            </View>
          </View>

          {/* Result Type */}
          <View className="items-center mb-6">
            <Text
              className="text-3xl font-bold text-center mb-1 leading-relaxed"
              style={{ color: character?.textColor || "#0a7ea4" }}
            >
              {character?.name}
            </Text>
            <Text
              className="text-lg text-center leading-relaxed"
              style={{ color: character?.textColor || "#0a7ea4" }}
            >
              {character?.description}
            </Text>
          </View>

          {/* Character Image */}
          {character ? (
            <View className="self-center mb-6">
              <Image
                source={{ uri: character.imageUrl }}
                style={{
                  width: 180,
                  height: 180,
                  borderRadius: 20,
                }}
                resizeMode="contain"
              />
            </View>
          ) : null}

          {/* One Liner */}
          <Text
            className="text-sm italic text-center mb-6"
            style={{ color: character?.textColor || "#687076", opacity: 0.9 }}
          >
            {state.result.oneLiner}
          </Text>

          {/* Description */}
          <View className="rounded-2xl p-5 mb-6" style={{ backgroundColor: character?.color ? `${character.color}20` : "#f5f5f5" }}>
            <Text className="text-sm leading-relaxed" style={{ color: character?.textColor || "#11181C" }}>
              {state.result.adhdDesc}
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
