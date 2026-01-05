import { StyleSheet, ScrollView, TouchableOpacity, Dimensions } from "react-native";
import { Image } from "expo-image";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";

const { width } = Dimensions.get("window");

export function FirstAidDetail({ navigation, route }: any) {
  const { item } = route.params;

  const imageMap: { [key: string]: any } = {
    bandage: require("@/assets/images/bandage.png"),
    "gauze-pads": require("@/assets/images/gauze-pad.png"),
    thermometer: require("@/assets/images/thermometer.png"),
    "bp-automatic": require("@/assets/images/blood-pressure.png"),
    "bp-manual": require("@/assets/images/blood-pressure.png"),
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
       

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Hero Card with Floating Image */}
          <LinearGradient
            colors={["#F0FDF4", "#DCFCE7"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            <ThemedView style={styles.floatingImageContainer}>
              <ThemedView style={styles.imageGlow} />
              <ThemedView style={styles.imageWrapper}>
                <Image
                  source={
                    imageMap[item.id] || require("@/assets/images/first-aid.png")
                  }
                  style={styles.heroImage}
                  contentFit="contain"
                />
              </ThemedView>
            </ThemedView>
            
            <ThemedText style={styles.heroDescription}>
              {item.description}
            </ThemedText>

            {item.types && (
              <ThemedView style={styles.typesWrapper}>
                <ThemedView style={styles.typesHeader}>
                  <IconSymbol size={16} name="list.bullet" color="#0B5D1E" />
                  <ThemedText style={styles.typesLabel}>Available Types</ThemedText>
                </ThemedView>
                <ThemedView style={styles.typesGrid}>
                  {item.types.map((type: string, index: number) => (
                    <LinearGradient
                      key={index}
                      colors={["#FFFFFF", "#F0FDF4"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.typeChip}
                    >
                      <ThemedText style={styles.typeChipText}>{type}</ThemedText>
                    </LinearGradient>
                  ))}
                </ThemedView>
              </ThemedView>
            )}
          </LinearGradient>

          {/* Steps Section with Enhanced Design */}
          <ThemedView style={styles.stepsSection}>
            <ThemedView style={styles.sectionHeader}>
              <ThemedView style={styles.sectionIconContainer}>
                <LinearGradient
                  colors={["#0B5D1E", "#15803D"]}
                  style={styles.sectionIconGradient}
                >
                  <IconSymbol size={20} name="list.number" color="#FFFFFF" />
                </LinearGradient>
              </ThemedView>
              <ThemedView>
                <ThemedText style={styles.sectionTitle}>
                  Instructions
                </ThemedText>
                <ThemedText style={styles.sectionSubtitle}>
                  {item.steps.length} easy steps to follow
                </ThemedText>
              </ThemedView>
            </ThemedView>

            {item.steps.map((step: any, index: number) => (
              <ThemedView key={step.stepNumber} style={styles.stepCard}>
                <ThemedView style={styles.stepIndicator}>
                  <LinearGradient
                    colors={["#0B5D1E", "#15803D"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.stepNumberBadge}
                  >
                    <ThemedText style={styles.stepNumberText}>
                      {step.stepNumber}
                    </ThemedText>
                  </LinearGradient>
                  {index < item.steps.length - 1 && (
                    <ThemedView style={styles.stepConnector} />
                  )}
                </ThemedView>
                
                <ThemedView style={styles.stepContent}>
                  <ThemedView style={styles.stepTitleRow}>
                    <ThemedText style={styles.stepTitle}>{step.title}</ThemedText>
                    <ThemedView style={styles.checkCircle}>
                      <IconSymbol size={14} name="checkmark" color="#0B5D1E" />
                    </ThemedView>
                  </ThemedView>
                  <ThemedText style={styles.stepDescription}>
                    {step.description}
                  </ThemedText>
                </ThemedView>
              </ThemedView>
            ))}
          </ThemedView>

          {/* Enhanced Normal Ranges */}
          {item.normalRanges && (
            <LinearGradient
              colors={["#EFF6FF", "#DBEAFE"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.rangesCard}
            >
              <ThemedView style={styles.rangesHeaderRow}>
                <ThemedView style={styles.rangesIconContainer}>
                  <IconSymbol size={24} name="chart.bar.fill" color="#3B82F6" />
                </ThemedView>
                <ThemedView>
                  <ThemedText style={styles.rangesTitle}>Normal Ranges</ThemedText>
                  <ThemedText style={styles.rangesSubtitle}>Reference values</ThemedText>
                </ThemedView>
              </ThemedView>
              
              {Object.entries(item.normalRanges).map(([key, value], index) => (
                <ThemedView key={key} style={styles.rangeRow}>
                  <ThemedView style={styles.rangeDot} />
                  <ThemedView style={styles.rangeContent}>
                    <ThemedText style={styles.rangeLabel}>
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </ThemedText>
                    <ThemedText style={styles.rangeValue}>{value as string}</ThemedText>
                  </ThemedView>
                </ThemedView>
              ))}
            </LinearGradient>
          )}

          {/* Enhanced Warnings */}
          {item.warnings && item.warnings.length > 0 && (
            <LinearGradient
              colors={["#FEF2F2", "#FEE2E2"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.warningsCard}
            >
              <ThemedView style={styles.warningsHeaderRow}>
                <ThemedView style={styles.warningIconContainer}>
                  <IconSymbol
                    size={24}
                    name="exclamationmark.triangle.fill"
                    color="#EF4444"
                  />
                </ThemedView>
                <ThemedView>
                  <ThemedText style={styles.warningsTitle}>
                    Safety First
                  </ThemedText>
                  <ThemedText style={styles.warningsSubtitle}>
                    Important precautions
                  </ThemedText>
                </ThemedView>
              </ThemedView>
              
              {item.warnings.map((warning: string, index: number) => (
                <ThemedView key={index} style={styles.warningRow}>
                  <ThemedView style={styles.warningDot}>
                    <IconSymbol size={8} name="circle.fill" color="#EF4444" />
                  </ThemedView>
                  <ThemedText style={styles.warningText}>{warning}</ThemedText>
                </ThemedView>
              ))}
            </LinearGradient>
          )}

          <ThemedView style={styles.bottomPadding} />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  headerContainer: {
    overflow: "hidden",
    elevation: 8,
    shadowColor: "#0B5D1E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  headerGradient: {
    paddingTop: 8,
    paddingBottom: 28,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    color: "rgba(255, 255, 255, 0.85)",
    fontWeight: "500",
    marginTop: 2,
  },
  placeholder: {
    width: 44,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  heroCard: {
    borderRadius: 28,
    padding: 28,
    marginBottom: 24,
    shadowColor: "#0B5D1E",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(11, 93, 30, 0.1)",
  },
  floatingImageContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  imageGlow: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#0B5D1E",
    opacity: 0.1,
    top: 10,
  },
  imageWrapper: {
    width: 120,
    height: 120,
    borderRadius: 28,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#0B5D1E",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  heroImage: {
    width: 72,
    height: 72,
  },
  heroDescription: {
    fontSize: 16,
    color: "#374151",
    lineHeight: 26,
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "500",
  },
  typesWrapper: {
    marginTop: 8,
  },
  typesHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  typesLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0B5D1E",
    marginLeft: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  typesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  typeChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    shadowColor: "#0B5D1E",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: "rgba(11, 93, 30, 0.15)",
  },
  typeChipText: {
    fontSize: 13,
    color: "#0B5D1E",
    fontWeight: "600",
  },
  stepsSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  sectionIconContainer: {
    marginRight: 12,
  },
  sectionIconGradient: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111827",
    letterSpacing: -0.5,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "500",
    marginTop: 2,
  },
  stepCard: {
    flexDirection: "row",
    marginBottom: 4,
  },
  stepIndicator: {
    alignItems: "center",
    marginRight: 16,
  },
  stepNumberBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#0B5D1E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  stepNumberText: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  stepConnector: {
    width: 3,
    flex: 1,
    backgroundColor: "#E5E7EB",
    marginTop: 8,
    marginBottom: 8,
    borderRadius: 2,
  },
  stepContent: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  stepTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  stepTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
    flex: 1,
    letterSpacing: -0.3,
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F0FDF4",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#0B5D1E",
  },
  stepDescription: {
    fontSize: 15,
    color: "#6B7280",
    lineHeight: 24,
    fontWeight: "400",
  },
  rangesCard: {
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
  rangesHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  rangesIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  rangesTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#1E40AF",
    letterSpacing: -0.3,
  },
  rangesSubtitle: {
    fontSize: 13,
    color: "#60A5FA",
    fontWeight: "500",
  },
  rangeRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(59, 130, 246, 0.15)",
  },
  rangeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#3B82F6",
    marginRight: 12,
  },
  rangeContent: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  rangeLabel: {
    fontSize: 15,
    color: "#1E40AF",
    fontWeight: "600",
    textTransform: "capitalize",
  },
  rangeValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#3B82F6",
  },
  warningsCard: {
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.2)",
  },
  warningsHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  warningIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  warningsTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#DC2626",
    letterSpacing: -0.3,
  },
  warningsSubtitle: {
    fontSize: 13,
    color: "#F87171",
    fontWeight: "500",
  },
  warningRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  warningDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    marginTop: 2,
  },
  warningText: {
    flex: 1,
    fontSize: 15,
    color: "#991B1B",
    lineHeight: 24,
    fontWeight: "500",
  },
  bottomPadding: {
    height: 32,
  },
});