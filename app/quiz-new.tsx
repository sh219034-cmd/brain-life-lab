import { ScrollView, Text, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { useQuiz } from '@/lib/quiz-context-new';
import { getQuestion } from '@/lib/quiz-questions';
import { useColors } from '@/hooks/use-colors';

export default function QuizScreen() {
  const router = useRouter();
  const colors = useColors();
  const { state, setAnswer, nextQuestion, prevQuestion, completeQuiz, getCurrentAnswer } = useQuiz();

  const currentQuestion = getQuestion(state.currentQuestion);
  const currentAnswer = getCurrentAnswer(state.currentQuestion);
  const progress = (state.currentQuestion / 30) * 100;

  if (!currentQuestion) {
    return (
      <ScreenContainer className="p-6">
        <Text className="text-center text-foreground text-lg font-semibold">質問が見つかりません</Text>
      </ScreenContainer>
    );
  }

  const handleScoreSelect = (score: number) => {
    setAnswer(state.currentQuestion, score);
  };

  const handleNext = () => {
    if (state.currentQuestion === 30) {
      completeQuiz();
      router.push('/result-new');
    } else {
      nextQuestion();
    }
  };

  const handlePrev = () => {
    if (state.currentQuestion > 1) {
      prevQuestion();
    }
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* ヘッダー */}
        <View className="mb-6">
          <Pressable onPress={() => router.back()} className="mb-4">
            <Text className="text-primary text-base font-semibold">← 戻る</Text>
          </Pressable>

          {/* プログレスバー */}
          <View className="mb-4">
            <View className="flex-row justify-between mb-2">
              <Text className="text-muted text-sm">質問 {state.currentQuestion}/30</Text>
              <Text className="text-muted text-sm">{Math.round(progress)}%</Text>
            </View>
            <View className="h-2 bg-border rounded-full overflow-hidden">
              <View
                className="h-full bg-primary rounded-full"
                style={{ width: `${progress}%` }}
              />
            </View>
          </View>
        </View>

        {/* 質問 */}
        <View className="mb-8">
          <Text className="text-2xl font-bold text-foreground mb-6 leading-tight">
            {currentQuestion.text}
          </Text>
        </View>

        {/* 5段階評価ボタン */}
        <View className="gap-3 mb-8">
          {[1, 2, 3, 4, 5].map((score) => (
            <Pressable
              key={score}
              onPress={() => handleScoreSelect(score)}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                  transform: [{ scale: pressed ? 0.98 : 1 }],
                },
              ]}
              className={`p-4 rounded-lg border-2 ${
                currentAnswer === score
                  ? 'bg-primary border-primary'
                  : 'bg-surface border-border'
              }`}
            >
              <Text
                className={`text-center font-semibold text-base ${
                  currentAnswer === score ? 'text-background' : 'text-foreground'
                }`}
              >
                {score === 1 && 'まったく当てはまらない'}
                {score === 2 && 'あまり当てはまらない'}
                {score === 3 && 'どちらでもない'}
                {score === 4 && 'かなり当てはまる'}
                {score === 5 && '非常に当てはまる'}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* ナビゲーションボタン */}
        <View className="flex-row gap-3 mt-auto">
          <Pressable
            onPress={handlePrev}
            disabled={state.currentQuestion === 1}
            style={({ pressed }) => [
              {
                opacity: state.currentQuestion === 1 ? 0.5 : pressed ? 0.7 : 1,
              },
            ]}
            className={`flex-1 py-3 px-4 rounded-lg border ${
              state.currentQuestion === 1
                ? 'bg-border border-border'
                : 'bg-surface border-border'
            }`}
          >
            <Text className={`text-center font-semibold ${
              state.currentQuestion === 1 ? 'text-muted' : 'text-foreground'
            }`}>前へ</Text>
          </Pressable>

          <Pressable
            onPress={handleNext}
            disabled={currentAnswer === null}
            style={({ pressed }) => [
              {
                opacity: currentAnswer === null ? 0.5 : pressed ? 0.7 : 1,
              },
            ]}
            className="flex-1 py-3 px-4 rounded-lg bg-primary"
          >
            <Text className="text-center font-semibold text-background">
              {state.currentQuestion === 30 ? '診断結果を見る' : '次へ'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
