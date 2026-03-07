import { ScrollView, Text, View, TouchableOpacity, useWindowDimensions, Image } from "react-native";
import { useEffect, useRef } from "react";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useQuiz } from "@/lib/quiz-context";
import { getAllADHDCharacters } from "@/lib/adhd-character-data";

export default function HomeScreen() {
  const router = useRouter();
  const { dispatch } = useQuiz();
  const scrollViewRef = useRef<ScrollView>(null);
  const { width } = useWindowDimensions();

  const handleStartQuiz = () => {
    dispatch({ type: "START_QUIZ" });
    router.push("./quiz" as any);
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="p-0">
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={{ flexGrow: 1 }}
        scrollEventThrottle={16}
      >
        {/* First View Section */}
        <View className="min-h-screen bg-gradient-to-b from-background to-blue-50 flex items-center justify-center px-6 py-12">
          <View className="items-center gap-2 mb-8">
            <Text className="text-sm font-bold text-primary tracking-widest">
              BRAIN & LIFE LAB
            </Text>
            <Text className="text-5xl font-bold text-primary text-center leading-tight">
              脳と人生の{"\n"}研究所
            </Text>
            <Text className="text-xl text-accent font-light mt-2">
              ADHD × MBTI 診断
            </Text>
          </View>

          <View className="gap-6 mb-8 max-w-md">
            <Text className="text-center text-base text-foreground leading-relaxed">
              「頑張れない」のではなく、{"\n"}やり方が合っていないだけかもしれない。{"\n\n"}あなたの脳の使い方を知れば、{"\n"}人生はもっと攻略しやすくなる。
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleStartQuiz}
            className="w-full max-w-xs bg-gradient-to-r from-accent to-purple-400 rounded-full py-5 px-6 shadow-lg active:opacity-90"
          >
            <Text className="text-white text-lg font-bold text-center">
              無料で診断する
            </Text>
          </TouchableOpacity>

          <Text className="text-xs text-muted mt-4">
            登録不要・スマホで3分
          </Text>
        </View>

        {/* Empathy Section */}
        <View className="bg-white px-6 py-10 gap-5">
          <Text className="text-xl font-bold text-foreground text-center mb-4">
            こんな悩み、ありませんか？
          </Text>

          <View className="border-l-4 border-sub-accent pl-4 py-3">
            <Text className="text-base text-foreground leading-relaxed">
              やる気はあるのに、なぜか着手できない
            </Text>
          </View>

          <View className="border-l-4 border-sub-accent pl-4 py-3">
            <Text className="text-base text-foreground leading-relaxed">
              考えすぎて結局動けず、一日が終わる
            </Text>
          </View>

          <View className="border-l-4 border-sub-accent pl-4 py-3">
            <Text className="text-base text-foreground leading-relaxed">
              好きなことには集中できるが、それ以外が苦痛
            </Text>
          </View>

          <View className="border-l-4 border-sub-accent pl-4 py-3">
            <Text className="text-base text-foreground leading-relaxed">
              人一倍疲れやすく、エネルギーの波が激しい
            </Text>
          </View>

          <Text className="text-sm text-foreground leading-relaxed mt-4">
            これらは「怠け」ではなく、脳の特性の現れ方かもしれません。ADHD傾向と言っても、その出方は人それぞれ。だからこそ、自分だけの「攻略法」が必要なのです。
          </Text>
        </View>

        {/* What You'll Learn Section */}
        <View className="bg-background px-6 py-10">
          <Text className="text-xl font-bold text-foreground text-center mb-6">
            この診断でわかること
          </Text>

          <View className="flex-row flex-wrap gap-3">
            {/* Grid Item 1 */}
            <View className="flex-1 min-w-[45%] bg-gray-100 rounded-2xl p-4">
              <Text className="text-sm font-bold text-primary mb-2">
                1. 行動タイプ
              </Text>
              <Text className="text-xs text-foreground leading-relaxed">
                実行機能のクセや、ハマりやすい落とし穴を分析。
              </Text>
            </View>

            {/* Grid Item 2 */}
            <View className="flex-1 min-w-[45%] bg-gray-100 rounded-2xl p-4">
              <Text className="text-sm font-bold text-primary mb-2">
                2. 思考タイプ
              </Text>
              <Text className="text-xs text-foreground leading-relaxed">
                MBTIに基づき、あなたの認知や情報の処理法を特定。
              </Text>
            </View>

            {/* Grid Item 3 */}
            <View className="flex-1 min-w-[45%] bg-gray-100 rounded-2xl p-4">
              <Text className="text-sm font-bold text-primary mb-2">
                3. エネルギー傾向
              </Text>
              <Text className="text-xs text-foreground leading-relaxed">
                どんな時に疲れ、どんな時にパワーが出るか可視化。
              </Text>
            </View>

            {/* Grid Item 4 */}
            <View className="flex-1 min-w-[45%] bg-gray-100 rounded-2xl p-4">
              <Text className="text-sm font-bold text-primary mb-2">
                4. 人生戦略
              </Text>
              <Text className="text-xs text-foreground leading-relaxed">
                あなたに合った環境選びと、ストレス回避のヒント。
              </Text>
            </View>
          </View>
        </View>

        {/* ADHD Character Types Section */}
        <View className="bg-white px-6 py-10">
          <Text className="text-lg font-bold text-foreground mb-6 text-center">
            5つのADHDタイプ
          </Text>

          <View className="gap-4">
            {getAllADHDCharacters().map((character) => (
              <View
                key={character.id}
                className="rounded-2xl p-4 flex-row items-center gap-4"
                style={{ backgroundColor: character.color }}
              >
                <Image
                  source={{ uri: character.imageUrl }}
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 12,
                  }}
                  resizeMode="contain"
                />
                <View className="flex-1">
                  <Text
                    className="font-bold text-sm mb-1"
                    style={{ color: character.textColor }}
                  >
                    {character.name}
                  </Text>
                  <Text
                    className="text-xs leading-relaxed"
                    style={{ color: character.textColor, opacity: 0.9 }}
                  >
                    {character.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ADHD × MBTI Explanation Section */}
        <View className="bg-gray-50 px-6 py-10">
          <Text className="text-lg font-bold text-foreground mb-4">
            ADHD × MBTI とは？
          </Text>

          <Text className="text-sm text-foreground leading-relaxed mb-3">
            ADHD傾向は「行動や実行」に現れやすく、MBTIは「思考や価値観」に現れます。
          </Text>

          <Text className="text-sm text-foreground leading-relaxed mb-5">
            この2つを掛け合わせることで、
            <Text className="font-bold">
              「なぜ私はこう考えて、こう動いてしまうのか」
            </Text>
            という構造がクリアになり、単なる性格診断を超えた、具体的な行動改善の地図が手に入ります。
          </Text>

          <View className="bg-white rounded-2xl p-4 border border-border">
            <Text className="text-sm text-foreground text-center leading-relaxed">
              自分を責めるのをやめ、{"\n"}
              <Text className="font-bold">「脳の構造」</Text>
              として人生をハックしましょう。
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View className="bg-gray-100 px-6 py-8 items-center">
          <Text className="text-xs text-muted">© 脳と人生の研究所</Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
