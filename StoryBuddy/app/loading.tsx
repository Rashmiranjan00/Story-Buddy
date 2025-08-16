import { View, Text, StyleSheet } from "react-native";
import { useEffect } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import LottieView from "lottie-react-native";
import { theme } from "@/constants/Theme";
import { Story } from "@/services/database";
import { generateStoryApi } from "@/services/api";

export default function LoadingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { childName, age, interests, llm = "gemini" } = params;

  useEffect(() => {
    const fetchAndGenerateStory = async () => {
      try {
        const parsedInterests = interests
          ? JSON.parse(interests as string)
          : [];
        const response = await generateStoryApi({
          childName: childName as string,
          age: parseInt(age as string),
          interests: parsedInterests,
          llm: llm as string,
        });

        const newStory: Story = {
          childName: childName as string,
          age: parseInt(age as string),
          interests: JSON.stringify(parsedInterests),
          storyContent: response.story,
          createdAt: new Date().toISOString(),
        };

        router.replace({
          pathname: "/story/[id]",
          params: { id: "new", ...newStory },
        });
      } catch (error) {
        console.error("Error generating story:", error);
        alert("Failed to generate story. Please try again.");
        router.back(); // Go back to the profile input screen on error
      }
    };

    fetchAndGenerateStory();
  }, [childName, age, interests, llm, router]);

  const llmName = llm === "openai" ? "OpenAI" : "Gemini";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Generating your magical story...</Text>
      <LottieView
        source={require("../assets/animations/loading-animation.json")}
        autoPlay
        loop
        style={styles.animation}
      />
      <Text style={styles.subtitle}>Using {llmName} AI</Text>
      <Text style={styles.subtitle}>Please wait</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.background,
    padding: theme.spacing.large,
  },
  title: {
    fontFamily: theme.fonts.baloo2,
    fontSize: theme.textVariants.h2.fontSize,
    fontWeight: theme.textVariants.h2.fontWeight,
    color: theme.colors.text,
    marginBottom: theme.spacing.medium,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: theme.fonts.nunito,
    fontSize: theme.textVariants.body.fontSize,
    color: theme.colors.text,
    textAlign: "center",
  },
  animation: {
    width: 200,
    height: 200,
  },
});
