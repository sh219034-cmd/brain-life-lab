import { ScrollView, Text, View, TouchableOpacity, Image, Share, Linking, useWindowDimensions } from "react-native";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ScreenContainer } from "@/components/screen-container";
import { useQuiz } from "@/lib/quiz-context";
import { getAllADHDTypes } from "@/lib/adhd-types-master";

export default function HomeScreen() {
  const router = useRouter();
  const { dispatch } = useQuiz();
  const scrollViewRef = useRef<ScrollView>(null);
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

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
        {/* ===== HERO IMAGE SECTION ===== */}
        <View className="w-full bg-gradient-to-b from-blue-100 to-purple-100 px-4 py-6">
          <Image
            source={{ uri: "https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375747824/nkMzsuBdUGlarFWX.png?Expires=1804517995&Signature=aa-BK2UB~wGXt1Nt7C7ASlT5Ld6iXP9vgeNdQ1aKxTLcjhzR5~-hdQ2wjaibekOJVVtOzF3IKZyzyd2vTOX5YygnSBocCMMuyazWIXvlMz5ON656y5RiXULKtnPufmYZ1yOt5~Afbz~J6oVPlx6LXxWlXKhHvANqLqfXQWpAaWL7X2jZMLlF8vLlC7Pz3jPb4ossE4eRCOAhZxtpVyaZ0QJFMpIJN~-aiY18Z4QqrCXP2bSYFPN7uEzYcTRn3Vp~8x0Av1nkqJJK8OfXIQtTIIfYBm-vmgO6V0WbmWOpgoD91SRjZvIm6piN9juR-pMeurfSxzKtj-Buh6SqMD8ESw__&Key-Pair-Id=K2HSFNDJXOU9YS" }}
            style={{
              width: "100%",
              height: 200,
              borderRadius: 16,
            }}
            resizeMode="cover"
          />
        </View>

        {/* ===== FIRST VIEW SECTION ===== */}
        <View className="bg-gradient-to-b from-blue-50 to-background flex items-center justify-center px-6 py-10">
          {/* 小見出し */}
          <Text className="text-sm text-muted text-center mb-3 tracking-widest">
            Brain×Life LAB
          </Text>
          {/* タイトル */}
          <Text className="text-2xl font-bold text-primary text-center leading-tight mb-2">
            脳と人生の研究所
          </Text>
          {/* サブタイトル */}
          <Text className="text-4xl font-semibold text-primary text-center mb-6">
            脳タイプ診断
          </Text>

          {/* サブコピー */}
          <Text className="text-sm text-muted text-center leading-relaxed mb-8">
            あなたのADHD脳は弱みじゃない。{"\n"}強みに変える思考タイプが3分でわかる
          </Text>

          {/* メインCTAボタン */}
          <TouchableOpacity
            onPress={handleStartQuiz}
            className="w-full bg-gradient-to-r from-accent to-purple-400 rounded-full py-8 px-6 shadow-lg active:opacity-85 mb-4"
          >
            <Text className="text-white text-lg font-bold text-center">
              無料で診断する
            </Text>
          </TouchableOpacity>

          {/* 補足文 */}
          <Text className="text-sm text-muted text-center">
            全12タイプ / スマホで簡単 / 登録不要
          </Text>
        </View>

        {/* ===== WHAT YOU'LL LEARN SECTION ===== */}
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
                2. 思考特性
              </Text>
              <Text className="text-xs text-foreground leading-relaxed">
                あなたの思考の側面を理解し、情報処理のクセを特定。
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

        {/* ===== EMPATHY SECTION ===== */}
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

        {/* ===== 2つ目の診断ボタン ===== */}
        <View className="bg-white px-6 py-8 items-center">
          <TouchableOpacity
            onPress={handleStartQuiz}
            className="w-full bg-gradient-to-r from-accent to-purple-400 rounded-full py-8 px-6 shadow-lg active:opacity-85"
          >
            <Text className="text-white text-lg font-bold text-center">
              無料で診断する
            </Text>
          </TouchableOpacity>
        </View>

        {/* ===== ADHD脳12タイプ一覧セクション ===== */}
        <View className="bg-white px-6 py-10">
          {/* 一覧見出し */}
          <Text className="text-2xl font-bold text-foreground mb-2 text-center">
            ADHD脳タイプ12
          </Text>
          <Text className="text-sm text-muted text-center mb-6">
            あなたの脳タイプはどれ？
          </Text>

          <View className="gap-4">
            {getAllADHDTypes().map((adhdType) => (
              <View
                key={adhdType.id}
                className="rounded-2xl p-5 flex-row items-center gap-4"
                style={{ backgroundColor: adhdType.color }}
              >
                <Image
                  source={adhdType.imageUrl}
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: 12,
                  }}
                  resizeMode="contain"
                />
                <View className="flex-1">
                  <Text
                    className="font-bold text-lg mb-1"
                    style={{ color: adhdType.textColor }}
                  >
                    {adhdType.name}
                  </Text>
                  <Text
                    className="text-sm font-semibold mb-2"
                    style={{ color: adhdType.textColor, opacity: 0.85 }}
                  >
                    {adhdType.catchphrase}
                  </Text>
                  <Text
                    className="text-sm leading-relaxed"
                    style={{ color: adhdType.textColor, opacity: 0.9 }}
                  >
                    {adhdType.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ===== 3つ目の診断ボタン ===== */}
        <View className="bg-white px-6 py-8 items-center">
          <TouchableOpacity
            onPress={handleStartQuiz}
            className="w-full bg-gradient-to-r from-accent to-purple-400 rounded-full py-8 px-6 shadow-lg active:opacity-85"
          >
            <Text className="text-white text-lg font-bold text-center">
              無料で診断する
            </Text>
          </TouchableOpacity>
        </View>

        {/* ===== ABOUT SECTION ===== */}
        <View className="bg-gray-50 px-6 py-10">
          <Text className="text-lg font-bold text-foreground mb-4">
            ADHD脳タイプ12とは？
          </Text>

          <Text className="text-sm text-foreground leading-relaxed mb-3">
            あなたの脳は、特定のパターンを持っています。
          </Text>

          <Text className="text-sm text-foreground leading-relaxed mb-5">
            この診断で、あなたの脳の特性を理解し、
            <Text className="font-bold">
              「自分らしい生き方」
            </Text>
            を見つけることができます。
          </Text>

          <View className="bg-white rounded-2xl p-4 border border-border">
            <Text className="text-sm text-foreground text-center leading-relaxed">
              自分を責めるのをやめ、{"\n"}
              <Text className="font-bold">「脳の特性」</Text>
              を活かして人生をハックしましょう。
            </Text>
          </View>
        </View>

        {/* ===== DISCLAIMER ===== */}
        <View className="bg-white px-6 py-8 items-center border-t border-border">
          <Text className="text-xs text-muted text-center leading-relaxed">
            ※本診断は自己理解のためのコンテンツであり、医療上の診断を行うものではありません。
          </Text>
        </View>

        {/* Footer */}
        <View className="bg-gray-100 px-6 py-8 items-center">
          <Text className="text-xs text-muted">© 脳と人生の研究所</Text>
        </View>
      </ScrollView>

      {/* 下部固定CTA は削除（メインCTAボタンで対応） */}
    </ScreenContainer>
  );
}
