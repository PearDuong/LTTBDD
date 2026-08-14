import { useState } from "react";
import {
    ActivityIndicator,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

type ImageMode =
  | "local"
  | "remote"
  | "loading"
  | "failed"
  | "informative"
  | "decorative";

interface CourseCardProps {
  title: string;
  code: string;
  mode: ImageMode;
}

const LOCAL_IMAGE = require("../../assets/images/icon.png");

const REMOTE_IMAGE =
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800";

const FAILED_IMAGE = "https://example.com/image-that-does-not-exist.jpg";

export default function CourseCard({ title, code, mode }: CourseCardProps) {
  const [loading, setLoading] = useState(mode === "loading");
  const [failed, setFailed] = useState(mode === "failed");

  const getImageSource = () => {
    switch (mode) {
      case "local":
      case "informative":
      case "decorative":
        return LOCAL_IMAGE;

      case "remote":
      case "loading":
        return { uri: REMOTE_IMAGE };

      case "failed":
        return { uri: FAILED_IMAGE };

      default:
        return LOCAL_IMAGE;
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        {!failed && (
          <Image
            source={getImageSource()}
            style={styles.image}
            resizeMode="cover"
            onLoadStart={() => {
              setLoading(true);
              setFailed(false);
            }}
            onLoad={() => {
              setLoading(false);
            }}
            onError={() => {
              setLoading(false);
              setFailed(true);
            }}
            accessibilityLabel={
              mode === "informative" ? `${title} course image` : undefined
            }
            accessible={mode === "informative"}
          />
        )}

        {loading && !failed && (
          <View style={styles.overlay}>
            <ActivityIndicator size="small" />
            <Text style={styles.overlayText}>Loading image...</Text>
          </View>
        )}

        {failed && (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderTitle}>Image unavailable</Text>
            <Text style={styles.placeholderText}>
              Course information is still available.
            </Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.code}>{code}</Text>

        <Text style={styles.title}>{title}</Text>

        <Text style={styles.description}>
          This course can still be viewed and selected even if the image cannot
          be loaded.
        </Text>

        <Pressable
          style={styles.button}
          accessibilityRole="button"
          accessibilityLabel={`View course ${title}`}
          accessibilityHint={`Opens details for ${title} (${code})`}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.buttonText}>View course</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    marginBottom: 16,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#eeeeee",
  },

  imageContainer: {
    width: "100%",
    height: 150,
    position: "relative",
    backgroundColor: "#dddddd",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.75)",
  },

  overlayText: {
    marginTop: 8,
    fontSize: 14,
  },

  placeholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  placeholderTitle: {
    fontSize: 16,
    fontWeight: "700",
  },

  placeholderText: {
    marginTop: 6,
    textAlign: "center",
  },

  content: {
    padding: 16,
  },

  code: {
    fontSize: 13,
    fontWeight: "600",
  },

  title: {
    marginTop: 4,
    fontSize: 20,
    fontWeight: "700",
  },

  description: {
    marginTop: 8,
    lineHeight: 22,
  },

  button: {
    marginTop: 14,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#222222",
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "600",
  },
});
