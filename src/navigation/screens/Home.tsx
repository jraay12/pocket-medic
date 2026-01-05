import { Image } from "expo-image";
import { StyleSheet, TouchableOpacity } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { useNavigation } from "@react-navigation/native";

export function Home() {
  const navigation = useNavigation();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.header}>
          <ThemedView style={styles.logoContainer}>
            <Image
              source={require("@/assets/images/stethoscope.png")}
              style={styles.image}
              contentFit="contain"
              transition={300}
            />
          </ThemedView>

          <ThemedView style={styles.textContainer}>
            <ThemedText style={styles.brandText}>Pocket</ThemedText>
            <ThemedText style={styles.brandTextAccent}>Medic</ThemedText>
          </ThemedView>
        </ThemedView>

        <TouchableOpacity style={styles.emergencyButton} activeOpacity={0.8}>
          <IconSymbol size={24} name="phone.fill" color="#FFFFFF" />
          <ThemedText style={styles.emergencyButtonText}>
            Emergency Call
          </ThemedText>
        </TouchableOpacity>

        <ThemedView style={styles.servicesContainer}>
          <ThemedText style={styles.sectionTitle}>Services</ThemedText>

          <ThemedView style={styles.grid}>
            <ServiceCard
              title="Symptoms Checker"
              imageSource={require("@/assets/images/stethoscope.png")}
              iconColor="#0B5D1E"
              backgroundColor="#F0FDF4"
              onPress={() => console.log("Find a Doctor pressed")}
            />
            <ServiceCard
              title="Medicine Guide"
              imageSource={require("@/assets/images/medicine.png")}
              iconColor="#3B82F6"
              backgroundColor="#EFF6FF"
              onPress={() => console.log("Book Appointment pressed")}
            />
            <ServiceCard
              title="First Aid"
              imageSource={require("@/assets/images/first-aid.png")}
              iconColor="#F59E0B"
              backgroundColor="#FEF3C7"
              onPress={() => navigation.navigate("FirstAid")}
            />
            <ServiceCard
              title="Vital Tracker"
              imageSource={require("@/assets/images/vital.png")}
              iconColor="#8B5CF6"
              backgroundColor="#F5F3FF"
              onPress={() => console.log("Prescriptions pressed")}
            />
          </ThemedView>
        </ThemedView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 48,
  },
  logoContainer: {
    width: 80,
    height: 80,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  image: {
    width: 80,
    height: 80,
  },
  textContainer: {
    flex: 1,
  },
  brandText: {
    fontSize: 40,
    fontWeight: "500",
    letterSpacing: -0.5,
    lineHeight: 36,
    color: "#0B5D1E",
  },
  brandTextAccent: {
    fontSize: 40,
    fontWeight: "500",
    letterSpacing: -0.5,
    lineHeight: 36,
    color: "#0B5D1E",
  },
  tagline: {
    fontSize: 14,
    opacity: 0.6,
    marginTop: 4,
    fontWeight: "400",
  },
  content: {
    marginTop: 8,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 16,
    opacity: 0.7,
    lineHeight: 24,
  },
  emergencyButton: {
    backgroundColor: "#EF4444",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    borderRadius: 16,
    shadowColor: "#EF4444",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  emergencyButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 12,
  },

  servicesContainer: {
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
    color: "#111827",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -6,
    justifyContent: "space-between", // Add this
  },
});
