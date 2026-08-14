import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

interface SecondaryButtonProps {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export default function SecondaryButton({
  label,
  onPress,
  disabled = false,
  loading = false,
}: SecondaryButtonProps) {
  const isDisabled = disabled || loading;
  const [isFocused, setIsFocused] = useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{
        disabled: isDisabled,
        busy: loading,
      }}
      disabled={isDisabled}
      onPress={onPress}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        isFocused && styles.focused,
        isDisabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator />
      ) : (
        <Text style={styles.label}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    minWidth: 160,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
  },

  pressed: {
    backgroundColor: "rgba(0,0,0,0.06)",
    opacity: 0.98,
  },

  focused: {
    borderWidth: 2,
    borderColor: "#ccd8ff",
  },

  disabled: {
    opacity: 0.5,
  },
});
