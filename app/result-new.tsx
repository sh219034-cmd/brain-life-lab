import { ScrollView, Text, View, Pressable, Image, Share, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { useQuiz } from '@/lib/quiz-context-new';
import { useColors } from '@/hooks/use-colors';

export default function ResultNewScreen() {
  const router = useRouter();
  const colors = useColors();
  const { state, resetQuiz } = useQuiz();

  if (!state.result) {
    return (
      <ScreenContainer className="p-6">
        <Text className="text-center text-foreground text-lg font-semibold">
          診断結果が見つかりません
        </Text>
        <Pressable
          onPress={() => router.push('/quiz-new')}
          className="mt-6 py-3 px-6 bg-primary rounded-lg"
        >
          <Text className="text-center font-semibold text-background">診断をやり直す</Text>
        </Pressable>
      </ScreenContainer>
    );
  }

  const { mainType, categoryScores } = state.result;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `私の脳タイプは「${mainType.name}」でした！\n\n${mainType.characteristics}\n\nあなたの脳タイプは？`,
        title: '脳と人生の研究所 - ADHD脳タイプ診断',
      });
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  const handleLINE = async () => {
    const lineUrl = 'https://line.me/R/ti/p/@example'; // 実際のLINE公式アカウントURLに置き換え
    try {
      await Linking.openURL(lineUrl);
    } catch (error) {
      console.error('LINE link error:', error);
    }
  };

  const handleReset = () => {
    resetQuiz();
    router.push('/');
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* 診断結果ラベル */}
        <View className="mb-6 items-center">
          <View className="bg-pink-200 px-6 py-2 rounded-full mb-4">
            <Text className="text-pink-600 font-bold text-sm">診断結果</Text>
          </View>
        </View>

        {/* キャラクター画像 */}
        <View className="mb-6 items-center">
          <Image
            source={typeof mainType.imageUrl === 'string' ? { uri: mainType.imageUrl } : mainType.imageUrl}
            style={{ width: 200, height: 200 }}
            className="rounded-2xl"
          />
        </View>

        {/* タイプ名と説明 */}
        <View className="mb-8 p-6 bg-surface rounded-2xl border border-border">
          <Text className="text-3xl font-bold text-foreground mb-2">{mainType.name}</Text>
          <Text className="text-lg font-semibold text-primary mb-4">{mainType.description}</Text>
          <Text className="text-base text-muted leading-relaxed">{mainType.characteristics}</Text>
        </View>

        {/* 強み */}
        <View className="mb-6">
          <Text className="text-xl font-bold text-foreground mb-3">強み</Text>
          <View className="gap-2">
            {mainType.strengths.map((strength, index) => (
              <View key={index} className="flex-row items-center gap-3">
                <View className="w-2 h-2 bg-primary rounded-full" />
                <Text className="text-base text-foreground">{strength}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 弱み */}
        <View className="mb-6">
          <Text className="text-xl font-bold text-foreground mb-3">弱み</Text>
          <View className="gap-2">
            {mainType.weaknesses.map((weakness, index) => (
              <View key={index} className="flex-row items-center gap-3">
                <View className="w-2 h-2 bg-error rounded-full" />
                <Text className="text-base text-foreground">{weakness}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 向いている環境 */}
        <View className="mb-8">
          <Text className="text-xl font-bold text-foreground mb-3">向いている環境</Text>
          <View className="gap-2">
            {mainType.suitableEnvironments.map((env, index) => (
              <View key={index} className="flex-row items-center gap-3">
                <View className="w-2 h-2 bg-success rounded-full" />
                <Text className="text-base text-foreground">{env}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* スコア表示（参考） */}
        <View className="mb-8 p-4 bg-surface rounded-lg border border-border">
          <Text className="text-sm font-semibold text-muted mb-3">カテゴリスコア</Text>
          {Object.entries(categoryScores).map(([category, score]) => (
            <View key={category} className="flex-row justify-between mb-2">
              <Text className="text-sm text-muted">{category}</Text>
              <Text className="text-sm font-semibold text-foreground">{score}/25</Text>
            </View>
          ))}
        </View>

        {/* SNSシェアボタン */}
        <Pressable
          onPress={handleShare}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          className="mb-3 py-4 px-6 bg-primary rounded-lg"
        >
          <Text className="text-center font-bold text-background text-base">
            結果をシェアする
          </Text>
        </Pressable>

        {/* LINE登録ボタン */}
        <Pressable
          onPress={handleLINE}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          className="mb-3 py-4 px-6 bg-green-500 rounded-lg"
        >
          <Text className="text-center font-bold text-white text-base">
            LINEで詳細解説を受け取る
          </Text>
        </Pressable>

        {/* 診断をやり直すボタン */}
        <Pressable
          onPress={handleReset}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          className="py-3 px-6 bg-surface border border-border rounded-lg"
        >
          <Text className="text-center font-semibold text-foreground">診断をやり直す</Text>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}
