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

          {/* ===== 2. Brain Type Name & 3. Type Label ===== */}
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

          {/* ===== 4. Characteristics ===== */}
          <View className="rounded-2xl p-5 mb-6" style={{ backgroundColor: `${adhdType.color}40` }}>
            <Text className="text-xs font-bold mb-2" style={{ color: adhdType.textColor }}>
              特徴
            </Text>
            <Text className="text-sm leading-relaxed" style={{ color: adhdType.textColor }}>
              {adhdType.description}
            </Text>
          </View>

          {/* ===== 5. Strengths ===== */}
          <View className="rounded-2xl p-5 mb-6" style={{ backgroundColor: `${adhdType.color}40` }}>
            <Text className="text-xs font-bold mb-2" style={{ color: adhdType.textColor }}>
              強み
            </Text>
            <Text className="text-sm leading-relaxed" style={{ color: adhdType.textColor }}>
              {adhdType.strengths}
            </Text>
          </View>

          {/* ===== 6. Weaknesses ===== */}
          <View className="rounded-2xl p-5 mb-6" style={{ backgroundColor: `${adhdType.color}40` }}>
            <Text className="text-xs font-bold mb-2" style={{ color: adhdType.textColor }}>
              弱み
            </Text>
            <Text className="text-sm leading-relaxed" style={{ color: adhdType.textColor }}>
              {adhdType.weaknesses}
            </Text>
          </View>

          {/* ===== 7. Suitable Environment ===== */}
          <View className="rounded-2xl p-5 mb-6" style={{ backgroundColor: `${adhdType.color}40` }}>
            <Text className="text-xs font-bold mb-2" style={{ color: adhdType.textColor }}>
              向いてる環境
            </Text>
            <Text className="text-sm leading-relaxed" style={{ color: adhdType.textColor }}>
              {adhdType.environment}
            </Text>
          </View>

          {/* ===== 8. Recommended Measures ===== */}
          <View className="rounded-2xl p-5 mb-6" style={{ backgroundColor: `${adhdType.color}40` }}>
            <Text className="text-xs font-bold mb-2" style={{ color: adhdType.textColor }}>
              おすすめ対策
            </Text>
            <Text className="text-sm leading-relaxed" style={{ color: adhdType.textColor }}>
              {/* 対策内容はタイプごとに異なります。ここはマスターデータから取得可能な項目です */}
              あなたの脳タイプに合わせた対策方法は、タイプ別攻略ガイドで詳しく解説しています。
            </Text>
          </View>

          {/* ===== 9. Compatible Work Style ===== */}
          <View className="rounded-2xl p-5 mb-6" style={{ backgroundColor: `${adhdType.color}40` }}>
            <Text className="text-xs font-bold mb-2" style={{ color: adhdType.textColor }}>
              相性のいい働き方
            </Text>
            <Text className="text-sm leading-relaxed" style={{ color: adhdType.textColor }}>
              {/* 働き方はタイプごとに異なります。ここはマスターデータから取得可能な項目です */}
              あなたのタイプに合った働き方のコツは、タイプ別攻略ガイドで詳しく解説しています。
            </Text>
          </View>

          {/* Blur Box with CTA */}
          <View className="rounded-2xl mb-6 bg-white bg-opacity-50 p-8 items-center justify-center">
            <Text className="font-bold text-sm mb-3 text-center">
              ＼ 特典配布中 ／
            </Text>
            <Text className="text-xs text-foreground text-center mb-6 px-4">
              あなたのタイプに合わせた{"\n"}"人生攻略マニュアル"の続きを公開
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

          {/* ===== SHARE SECTION ===== */}
          <View className="border-t border-gray-200 pt-6 mb-6">
            <Text className="text-lg font-bold text-foreground text-center mb-4">
              結果をシェアする
            </Text>
            <View className="flex-row gap-4 mb-6 justify-center items-center">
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
          <View className="border-t border-gray-200 pt-6">
            <TouchableOpacity
              onPress={handleReset}
              className="bg-gray-200 rounded-full py-3 px-6"
            >
              <Text className="text-foreground text-center font-semibold text-sm">
                もう一度診断する
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ===== DISCLAIMER ===== */}
        <View className="bg-white rounded-2xl p-4 border border-border mb-8 mx-4">
          <Text className="text-xs text-muted text-center leading-relaxed">
            ※本診断は自己理解のためのコンテンツであり、医療上の診断を行うものではありません。
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
