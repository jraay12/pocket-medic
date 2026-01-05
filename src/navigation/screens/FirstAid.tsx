import { StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/ui/IconSymbol";
import firstAidGuide from "@/mockedData/firstAidGuide.json";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";

export function FirstAid() {
  const imageMap: { [key: string]: any } = {
    bandage: require("@/assets/images/bandage.png"),
    "gauze-pads": require("@/assets/images/gauze-pad.png"),
    thermometer: require("@/assets/images/thermometer.png"),
    "bp-automatic": require("@/assets/images/blood-pressure.png"),
    "bp-manual": require("@/assets/images/blood-pressure.png"),
  };

  const navigation = useNavigation();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <IconSymbol size={24} name="chevron.left" color="#0B5D1E" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>First Aid Guide</ThemedText>
          <ThemedView style={styles.placeholder} />
        </ThemedView>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          <ThemedText style={styles.subtitle}>
            Learn how to use essential first aid items
          </ThemedText>

          <ThemedView style={styles.itemsContainer}>
            {firstAidGuide.firstAidItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.itemCard}
                activeOpacity={0.7}
                onPress={() => navigation.navigate("FirstAidDetail", { item })}
              >
                <ThemedView style={styles.itemIconContainer}>
                  <Image
                    source={
                      imageMap[item.id] ||
                      require("@/assets/images/first-aid.png")
                    }
                    style={styles.itemImage}
                    contentFit="contain"
                  />
                </ThemedView>

                <ThemedView style={styles.itemContent}>
                  <ThemedText style={styles.itemTitle}>{item.name}</ThemedText>
                  <ThemedText style={styles.itemDescription}>
                    {item.description}
                  </ThemedText>
                  <ThemedText style={styles.stepsCount}>
                    {item.steps.length} steps
                  </ThemedText>
                </ThemedView>

                <IconSymbol size={20} name="chevron.right" color="#9CA3AF" />
              </TouchableOpacity>
            ))}
          </ThemedView>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  itemsContainer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 24,
  },
  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  itemIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: "#F0FDF4",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 6,
    lineHeight: 18,
  },
  stepsCount: {
    fontSize: 12,
    color: "#0B5D1E",
    fontWeight: "500",
  },
  itemImage: {
    width: 48,
    height: 48,
  },
});
