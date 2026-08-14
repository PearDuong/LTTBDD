import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

interface IconButtonProps {
  icon: string;
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export default function IconButton({
  icon,
  label,
  onPress,
  disabled = false,
  loading = false,
}: IconButtonProps) {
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
        <Text style={styles.icon}>{icon}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    fontSize: 22,
  },

  pressed: {
    backgroundColor: "rgba(0,0,0,0.06)",
    opacity: 0.9,
  },

  focused: {
    borderWidth: 2,
    borderColor: "#cfdcff",
  },

  disabled: {
    opacity: 0.45,
  },
});
