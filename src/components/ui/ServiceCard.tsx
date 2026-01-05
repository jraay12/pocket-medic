import {
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
} from "react-native";
import { Image } from "expo-image";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { IconSymbol } from "@/components/ui/IconSymbol";

interface ServiceCardProps {
  title: string;
  iconName?: any;
  iconColor?: string;
  imageSource?: ImageSourcePropType;

  backgroundColor?: string;
  onPress: () => void;
}

export function ServiceCard({
  title,
  iconName,
  imageSource,
  iconColor = "#0B5D1E",
  backgroundColor = "#F0FDF4",
  onPress,
}: ServiceCardProps) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.7} onPress={onPress}>
      <ThemedView style={[styles.iconContainer, { backgroundColor }]}>
        {imageSource ? (
          <Image
            source={imageSource}
            style={styles.image}
            contentFit="contain"
          />
        ) : iconName ? (
          <IconSymbol size={32} name={iconName} color={iconColor} />
        ) : null}
      </ThemedView>

      <ThemedText style={styles.title}>{title}</ThemedText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    aspectRatio: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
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
    marginBottom: 12,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    color: "#111827",
  },
  image: {
    width: 32,
    height: 32,
  }
});
