import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { theme } from "@/constants/Theme";

export default function OnboardingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to StoryBuddy!</Text>
      <Text style={styles.subtitle}>
        Create magical, personalized bedtime stories.
      </Text>
      <Link href="/profile" asChild>
        <Button title="Get Started" color={theme.colors.accent} />
      </Link>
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
    fontSize: theme.textVariants.h1.fontSize,
    fontWeight: theme.textVariants.h1.fontWeight,
    color: theme.colors.text,
    marginBottom: theme.spacing.medium,
  },
  subtitle: {
    fontFamily: theme.fonts.nunito,
    fontSize: theme.textVariants.body.fontSize,
    color: theme.colors.text,
    textAlign: "center",
    marginBottom: theme.spacing.large,
  },
});
