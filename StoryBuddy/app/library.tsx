import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { useState, useCallback } from "react";
import { theme } from "@/constants/Theme";
import { getStories, Story } from "@/services/database";

interface StoryCardProps {
  story: Story;
  onPress: (story: Story) => void;
}

const StoryCard: React.FC<StoryCardProps> = ({ story, onPress }) => (
  <TouchableOpacity style={styles.storyCard} onPress={() => onPress(story)}>
    <Text style={styles.storyCardTitle}>{story.childName}&apos;s Story</Text>
    <Text style={styles.storyCardDate}>
      {new Date(story.createdAt).toLocaleDateString()}
    </Text>
  </TouchableOpacity>
);

export default function LibraryScreen() {
  const router = useRouter();
  const [stories, setStories] = useState<Story[]>([]);

  const fetchStories = async () => {
    try {
      const fetchedStories = await getStories();
      setStories(fetchedStories);
    } catch (error) {
      console.error("Failed to fetch stories:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchStories();
    }, [])
  );

  const handleNewStory = () => {
    router.push("/profile");
  };

  const handleStoryPress = (story: Story) => {
    router.push({
      pathname: "/story/[id]",
      params: { id: story.id?.toString() || "0", ...story },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Story Library</Text>

      {stories.length === 0 ? (
        <View style={styles.storyGridPlaceholder}>
          <Text style={styles.placeholderText}>No stories saved yet.</Text>
          <Text style={styles.placeholderText}>Create your first story!</Text>
        </View>
      ) : (
        <FlatList
          data={stories}
          keyExtractor={(item) => item.id?.toString() || item.createdAt}
          renderItem={({ item }) => (
            <StoryCard story={item} onPress={handleStoryPress} />
          )}
          contentContainerStyle={styles.storyListContent}
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={handleNewStory}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.medium,
  },
  title: {
    fontFamily: theme.fonts.baloo2,
    fontSize: theme.textVariants.h2.fontSize,
    fontWeight: theme.textVariants.h2.fontWeight,
    color: theme.colors.text,
    marginBottom: theme.spacing.large,
    textAlign: "center",
  },
  storyGridPlaceholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.medium,
  },
  placeholderText: {
    fontFamily: theme.fonts.nunito,
    fontSize: theme.textVariants.body.fontSize,
    color: theme.colors.text,
    marginBottom: theme.spacing.small,
  },
  fab: {
    position: "absolute",
    width: 60,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    right: theme.spacing.large,
    bottom: theme.spacing.large,
    backgroundColor: theme.colors.accent,
    borderRadius: 30,
    ...theme.shadows,
  },
  fabText: {
    fontSize: 30,
    color: "white",
  },
  storyListContent: {
    paddingBottom: 80, // To make space for FAB
  },
  storyCard: {
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.medium,
    marginBottom: theme.spacing.medium,
    ...theme.shadows,
  },
  storyCardTitle: {
    fontFamily: theme.fonts.baloo2,
    fontSize: theme.textVariants.body.fontSize,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  storyCardDate: {
    fontFamily: theme.fonts.nunito,
    fontSize: (theme.textVariants.body.fontSize || 16) * 0.8,
    color: theme.colors.text,
    marginTop: theme.spacing.small / 2,
  },
});
