import { ScrollView, Text, View, TouchableOpacity, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useQuiz } from "@/lib/quiz-context";
import { QUESTIONS } from "@/lib/quiz-data-v2";

export default function QuizScreen() {
  const router = useRouter();
  const { state, dispatch } = useQuiz();

  if (!state.isQuizStarted) {
    return (
      <ScreenContainer>
        <View className="flex-1 items-center justify-center">
          <Text className="text-foreground">クイズを開始してください</Text>
        </View>
      </ScreenContainer>
    );
  }

  if (state.result) {
    router.replace("./result" as any);
    return null;
  }

  const currentQuestion = QUESTIONS[state.currentIndex];
  const progress = ((state.currentIndex + 1) / QUESTIONS.length) * 100;

  // 回答オプション（1-5段階）
  const options = [
    { label: "とても当てはまる", value: 5 },
    { label: "やや当てはまる", value: 4 },
    { label: "どちらでもない", value: 3 },
    { label: "あまり当てはまらない", value: 2 },
    { label: "全く当てはまらない", value: 1 },
  ];

  const handleSelectOption = (value: number) => {
    dispatch({ type: "SELECT_OPTION", payload: value });
  };

  const handleGoBack = () => {
    dispatch({ type: "GO_BACK" });
  };

  return (
    <ScreenContainer containerClassName="bg-white" className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Progress Bar */}
        <View className="w-full h-1.5 bg-gray-200 rounded-full mb-10 overflow-hidden">
          <View
            className="h-full bg-accent rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </View>

        {/* Question Number */}
        <Text className="text-xs font-semibold text-accent mb-3">
          Question {state.currentIndex + 1}/{QUESTIONS.length}
        </Text>

        {/* Question Text */}
        <Text className="text-xl font-bold text-foreground mb-8 leading-relaxed min-h-20">
          {currentQuestion.text}
        </Text>

        {/* Options */}
        <View className="gap-3 mb-8">
                {options.map((option) => {
            const isSelected = state.answers[state.currentIndex] === option.value;
            return (
              <Pressable
                key={option.value}
                onPress={() => handleSelectOption(option.value)}
                style={({ pressed }) => [
                  {
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
              >
                <View
                  className={`px-4 py-4 rounded-2xl border-2 transition-all ${
                    isSelected ? "bg-blue-50 border-accent" : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <Text
                    className={`text-base font-medium ${
                      isSelected ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {option.label}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Back Button */}
        <View className="flex-row justify-between items-center mt-8">
          {state.currentIndex > 0 ? (
            <TouchableOpacity onPress={handleGoBack}>
              <Text className="text-sm text-muted underline">
                前の質問に戻る
              </Text>
            </TouchableOpacity>
          ) : (
            <View />
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
