import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useState, useEffect } from "react";
import { Link } from "expo-router";
import { theme } from "@/constants/Theme";
import { getAvailableLLMs, LLMOption } from "@/services/api";

interface InterestChipProps {
  interest: string;
  onPress: () => void;
  isSelected: boolean;
}

const InterestChip: React.FC<InterestChipProps> = ({
  interest,
  onPress,
  isSelected,
}) => (
  <TouchableOpacity
    style={[
      styles.chip,
      {
        backgroundColor: isSelected ? theme.colors.accent : theme.colors.chip1,
      },
    ]}
    onPress={onPress}
  >
    <Text style={styles.chipText}>{interest}</Text>
  </TouchableOpacity>
);

interface LLMSelectorProps {
  llms: LLMOption[];
  selectedLLM: string;
  onSelect: (llmId: string) => void;
}

const LLMSelector: React.FC<LLMSelectorProps> = ({
  llms,
  selectedLLM,
  onSelect,
}) => (
  <View style={styles.llmContainer}>
    <Text style={styles.label}>Choose AI Storyteller:</Text>
    {llms.map((llm) => (
      <TouchableOpacity
        key={llm.id}
        style={[
          styles.llmOption,
          {
            backgroundColor:
              selectedLLM === llm.id
                ? theme.colors.accent
                : theme.colors.inputBackground,
            opacity: llm.available ? 1 : 0.5,
          },
        ]}
        onPress={() => llm.available && onSelect(llm.id)}
        disabled={!llm.available}
      >
        <View style={styles.llmOptionContent}>
          <Text
            style={[
              styles.llmName,
              { color: selectedLLM === llm.id ? "white" : theme.colors.text },
            ]}
          >
            {llm.name}
          </Text>
          <Text
            style={[
              styles.llmDescription,
              { color: selectedLLM === llm.id ? "white" : theme.colors.text },
            ]}
          >
            {llm.description}
          </Text>
        </View>
        {selectedLLM === llm.id && (
          <Text style={styles.selectedIndicator}>✓</Text>
        )}
      </TouchableOpacity>
    ))}
  </View>
);

export default function ProfileInputScreen() {
  const [childName, setChildName] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [interests, setInterests] = useState<string[]>([]);
  const [selectedLLM, setSelectedLLM] = useState<string>("gemini");
  const [availableLLMs, setAvailableLLMs] = useState<LLMOption[]>([]);
  const [loadingLLMs, setLoadingLLMs] = useState<boolean>(true);

  const availableInterests = [
    "Dinosaurs",
    "Space",
    "Princesses",
    "Cars",
    "Animals",
    "Magic",
  ];

  useEffect(() => {
    const fetchLLMs = async () => {
      try {
        const llms = await getAvailableLLMs();
        setAvailableLLMs(llms);
        // Set default to first available LLM
        if (llms.length > 0) {
          setSelectedLLM(llms[0].id);
        }
      } catch (error) {
        console.error("Failed to fetch LLMs:", error);
      } finally {
        setLoadingLLMs(false);
      }
    };

    fetchLLMs();
  }, []);

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const handleCreateStory = () => {
    console.log({ childName, age, interests, selectedLLM });
  };

  const isFormValid = childName && age && interests.length > 0 && selectedLLM;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Tell us about your child</Text>

      <TextInput
        style={styles.input}
        placeholder="Child's Name"
        placeholderTextColor={theme.colors.text}
        value={childName}
        onChangeText={setChildName}
      />

      <TextInput
        style={styles.input}
        placeholder="Child's Age"
        placeholderTextColor={theme.colors.text}
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      <Text style={styles.label}>Interests:</Text>
      <View style={styles.chipsContainer}>
        {availableInterests.map((interest) => (
          <InterestChip
            key={interest}
            interest={interest}
            onPress={() => toggleInterest(interest)}
            isSelected={interests.includes(interest)}
          />
        ))}
      </View>

      {loadingLLMs ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color={theme.colors.accent} />
          <Text style={styles.loadingText}>Loading AI options...</Text>
        </View>
      ) : (
        <LLMSelector
          llms={availableLLMs}
          selectedLLM={selectedLLM}
          onSelect={setSelectedLLM}
        />
      )}

      <View style={styles.buttonContainer}>
        <Link
          href={{
            pathname: "/loading",
            params: {
              childName,
              age,
              interests: JSON.stringify(interests),
              llm: selectedLLM,
            },
          }}
          asChild
          disabled={!isFormValid}
        >
          <Button
            title="Create Story"
            color={theme.colors.accent}
            onPress={handleCreateStory}
            disabled={!isFormValid}
          />
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.large,
    backgroundColor: theme.colors.background,
  },
  title: {
    fontFamily: theme.fonts.baloo2,
    fontSize: theme.textVariants.h2.fontSize,
    fontWeight: theme.textVariants.h2.fontWeight,
    color: theme.colors.text,
    marginBottom: theme.spacing.large,
    textAlign: "center",
  },
  input: {
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.medium,
    marginBottom: theme.spacing.medium,
    fontFamily: theme.fonts.nunito,
    fontSize: theme.textVariants.body.fontSize,
    color: theme.colors.text,
  },
  label: {
    fontFamily: theme.fonts.nunito,
    fontSize: theme.textVariants.body.fontSize,
    color: theme.colors.text,
    marginBottom: theme.spacing.small,
    fontWeight: "bold",
  },
  chipsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: theme.spacing.large,
  },
  chip: {
    paddingVertical: theme.spacing.small,
    paddingHorizontal: theme.spacing.medium,
    borderRadius: theme.borderRadius.large,
    marginRight: theme.spacing.small,
    marginBottom: theme.spacing.small,
  },
  chipText: {
    fontFamily: theme.fonts.nunito,
    fontSize: theme.textVariants.body.fontSize,
    color: theme.colors.text,
  },
  llmContainer: {
    marginBottom: theme.spacing.large,
  },
  llmOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: theme.spacing.medium,
    borderRadius: theme.borderRadius.medium,
    marginBottom: theme.spacing.small,
    ...theme.shadows,
  },
  llmOptionContent: {
    flex: 1,
  },
  llmName: {
    fontFamily: theme.fonts.baloo2,
    fontSize: theme.textVariants.body.fontSize,
    fontWeight: "bold",
    marginBottom: 4,
  },
  llmDescription: {
    fontFamily: theme.fonts.nunito,
    fontSize: (theme.textVariants.body.fontSize || 16) * 0.9,
  },
  selectedIndicator: {
    fontSize: 20,
    color: "white",
    fontWeight: "bold",
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: theme.spacing.medium,
    marginBottom: theme.spacing.large,
  },
  loadingText: {
    fontFamily: theme.fonts.nunito,
    fontSize: theme.textVariants.body.fontSize,
    color: theme.colors.text,
    marginLeft: theme.spacing.small,
  },
  buttonContainer: {
    marginTop: theme.spacing.medium,
    marginBottom: theme.spacing.large,
  },
});
