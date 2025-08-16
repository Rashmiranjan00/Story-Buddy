import { View, Text, StyleSheet, ScrollView, Button } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { theme } from "@/constants/Theme";
import { saveStory, Story } from "@/services/database";

export default function StoryReadingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { storyContent, childName, age, interests } =
    params as unknown as Story;

  const handleSaveStory = async () => {
    if (storyContent && childName && age && interests) {
      const newStory: Story = {
        childName: childName,
        age: age,
        interests: interests,
        storyContent: storyContent,
        createdAt: new Date().toISOString(),
      };
      try {
        await saveStory(newStory);
        alert("Story saved successfully!");
      } catch (error) {
        console.error("Failed to save story:", error);
        alert("Failed to save story.");
      }
    } else {
      alert("Cannot save an empty story.");
    }
  };

  const handleExportStory = () => {
    // Placeholder for exporting story to PDF
    console.log("Exporting story:", storyContent);
    alert("Story exported (simulated)!");
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.storyContainer}>
        <Text style={styles.storyText}>{storyContent}</Text>
      </ScrollView>
      <View style={styles.buttonContainer}>
        <Button
          title="Save Story"
          onPress={handleSaveStory}
          color={theme.colors.accent}
        />
        <Button
          title="Export to PDF"
          onPress={handleExportStory}
          color={theme.colors.accent}
        />
      </View>
      <Button
        title="Go to Library"
        onPress={() => router.push("/library")}
        color={theme.colors.text}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.medium,
  },
  storyContainer: {
    flex: 1,
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.medium,
    marginBottom: theme.spacing.medium,
  },
  storyText: {
    fontFamily: theme.fonts.nunito,
    fontSize: theme.textVariants.body.fontSize,
    color: theme.colors.text,
    lineHeight: (theme.textVariants.body.fontSize || 16) * 1.5,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: theme.spacing.medium,
  },
});
