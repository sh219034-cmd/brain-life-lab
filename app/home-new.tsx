import { ScrollView, Text, View, Pressable, Image, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { ADHD_TYPES } from '@/lib/quiz-new-logic';
import { useColors } from '@/hooks/use-colors';

export default function HomeNewScreen() {
  const router = useRouter();
  const colors = useColors();

  const handleStartQuiz = () => {
    router.push('/quiz-new');
  };

  const typesArray = Object.values(ADHD_TYPES);

  const renderCharacterCard = ({ item }: { item: typeof ADHD_TYPES[1] }) => (
    <View className="flex-1 mx-2 mb-4">
      <View className="bg-surface rounded-2xl p-4 border border-border overflow-hidden">
        <Image
          source={typeof item.imageUrl === 'string' ? { uri: item.imageUrl } : item.imageUrl}
          style={{ width: '100%', height: 120 }}
          className="rounded-lg mb-3"
        />
        <Text className="text-lg font-bold text-foreground mb-1">{item.name}</Text>
        <Text className="text-xs text-muted">{item.description}</Text>
      </View>
    </View>
  );

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* ヘッダー */}
        <View className="mb-8 items-center">
          <Text className="text-4xl font-bold text-foreground mb-2">脳と人生の研究所</Text>
          <Text className="text-base text-muted text-center">
            あなたの脳タイプを診断して、自分らしい生き方を見つけよう
          </Text>
        </View>

        {/* ファーストビュー */}
        <View className="mb-8 p-6 bg-primary rounded-2xl items-center">
          <Text className="text-2xl font-bold text-background mb-4 text-center">
            12タイプのADHD脳タイプ診断
          </Text>
          <Text className="text-sm text-background text-center mb-6 leading-relaxed">
            30問の質問に答えるだけで、あなたの脳タイプが分かります。
            自分の特性を理解して、より良い人生を送るためのヒントを得られます。
          </Text>
          <Pressable
            onPress={handleStartQuiz}
            style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}
            className="bg-background px-8 py-3 rounded-full"
          >
            <Text className="text-primary font-bold text-base">診断を始める</Text>
          </Pressable>
        </View>

        {/* 12タイプの紹介 */}
        <View className="mb-8">
          <Text className="text-2xl font-bold text-foreground mb-4">12タイプのキャラクター</Text>
          <FlatList
            data={typesArray}
            renderItem={renderCharacterCard}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
          />
        </View>

        {/* 診断について */}
        <View className="mb-8 p-6 bg-surface rounded-2xl border border-border">
          <Text className="text-xl font-bold text-foreground mb-4">診断について</Text>
          <View className="gap-3">
            <View className="flex-row gap-3">
              <Text className="text-primary font-bold">📋</Text>
              <Text className="flex-1 text-muted">
                30問の質問に5段階で答えます（所要時間：約5分）
              </Text>
            </View>
            <View className="flex-row gap-3">
              <Text className="text-primary font-bold">🧠</Text>
              <Text className="flex-1 text-muted">
                6つのカテゴリでスコアを計算し、あなたの脳タイプを判定します
              </Text>
            </View>
            <View className="flex-row gap-3">
              <Text className="text-primary font-bold">✨</Text>
              <Text className="flex-1 text-muted">
                診断結果から、あなたの強み・弱み・向いている環境が分かります
              </Text>
            </View>
          </View>
        </View>

        {/* 6つのカテゴリ説明 */}
        <View className="mb-8">
          <Text className="text-xl font-bold text-foreground mb-4">診断の6つのカテゴリ</Text>
          <View className="gap-3">
            {[
              { title: '過集中', desc: '好きなことへの集中力' },
              { title: '思考暴走', desc: '頭の回転速度と思考の止まらなさ' },
              { title: 'エネルギー', desc: 'エネルギーの波状変動' },
              { title: '実行機能', desc: 'やることの実行能力' },
              { title: '対人ストレス', desc: '人間関係のストレス感度' },
              { title: '刺激衝動', desc: '新しさを求める衝動' },
            ].map((item, index) => (
              <View key={index} className="p-3 bg-surface rounded-lg border border-border">
                <Text className="font-bold text-foreground">{item.title}</Text>
                <Text className="text-sm text-muted">{item.desc}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* CTA */}
        <Pressable
          onPress={handleStartQuiz}
          style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}
          className="mb-4 py-4 px-6 bg-primary rounded-lg"
        >
          <Text className="text-center font-bold text-background text-base">
            今すぐ診断を始める
          </Text>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}
