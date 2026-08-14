import React, { useEffect, useRef, useState } from "react";
import {
    findNodeHandle,
    Keyboard,
    KeyboardAvoidingView,
    NativeSyntheticEvent,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TextInputFocusEventData,
    UIManager,
    useWindowDimensions,
    View,
} from "react-native";

function makeFields(n: number) {
  return Array.from({ length: n }).map((_, i) => ({
    id: String(i),
    label: `Field ${i + 1}`,
  }));
}

function measureBottom(ref: any): Promise<number> {
  return new Promise((resolve) => {
    if (!ref.current) return resolve(0);
    const node = findNodeHandle(ref.current);
    if (!node) return resolve(0);
    UIManager.measureInWindow(
      node,
      (x: number, y: number, w: number, h: number) => {
        resolve(y + h);
      },
    );
  });
}

function BadForm() {
  const fields = makeFields(10);
  const lastRef = useRef<TextInput | null>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const { height: windowHeight } = useWindowDimensions();

  useEffect(() => {
    const s1 = Keyboard.addListener("keyboardDidShow", (e) =>
      setKeyboardHeight(e.endCoordinates.height),
    );
    const s2 = Keyboard.addListener("keyboardDidHide", () =>
      setKeyboardHeight(0),
    );
    return () => {
      s1.remove();
      s2.remove();
    };
  }, []);

  const onFocusLast = async (
    _e: NativeSyntheticEvent<TextInputFocusEventData>,
  ) => {
    const bottom = await measureBottom(lastRef);
    const visibleHeight = windowHeight - keyboardHeight;
    console.log(
      "[BadForm] last field bottom:",
      bottom,
      "visibleHeight:",
      visibleHeight,
    );
    if (bottom > visibleHeight) {
      console.warn("[BadForm] Last field is hidden by keyboard (FAIL)");
    } else {
      console.log("[BadForm] Last field is visible");
    }
  };

  return (
    <View style={styles.formContainer}>
      <Text style={styles.demoTitle}>
        Bad form (keyboard will hide last field)
      </Text>
      <ScrollView>
        {fields.map((f, i) => (
          <View key={f.id} style={styles.fieldRow}>
            <Text style={styles.fieldLabel}>{f.label}</Text>
            <TextInput
              style={styles.input}
              placeholder={f.label}
              ref={i === fields.length - 1 ? lastRef : undefined}
              onFocus={i === fields.length - 1 ? onFocusLast : undefined}
              returnKeyType="done"
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function GoodForm() {
  const fields = makeFields(10);
  const scrollRef = useRef<ScrollView | null>(null);
  const lastRef = useRef<TextInput | null>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const { height: windowHeight } = useWindowDimensions();

  useEffect(() => {
    const s1 = Keyboard.addListener("keyboardDidShow", (e) =>
      setKeyboardHeight(e.endCoordinates.height),
    );
    const s2 = Keyboard.addListener("keyboardDidHide", () =>
      setKeyboardHeight(0),
    );
    return () => {
      s1.remove();
      s2.remove();
    };
  }, []);

  const onFocusLast = async () => {
    // scroll to the last input so it's visible above the keyboard
    if (lastRef.current && scrollRef.current) {
      setTimeout(async () => {
        // measure and scroll
        const bottom = await measureBottom(lastRef);
        const visibleHeight = windowHeight - keyboardHeight;
        if (bottom > visibleHeight) {
          // compute offset to scroll so that last input's bottom is just above keyboard
          const extra = bottom - visibleHeight + 12; // small padding
          scrollRef.current?.scrollTo({ y: extra, animated: true });
          console.log("[GoodForm] scrolled by", extra, "to reveal last field");
        }
        // re-measure
        const finalBottom = await measureBottom(lastRef);
        const finalVisible = windowHeight - keyboardHeight;
        if (finalBottom > finalVisible) {
          console.warn(
            "[GoodForm] Last field still hidden after scroll (unexpected)",
          );
        } else {
          console.log("[GoodForm] Last field visible after scroll (PASS)");
        }
      }, 100);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.formContainer}
      behavior={Platform.select({ ios: "padding", android: undefined })}
    >
      <Text style={styles.demoTitle}>
        Good form (KeyboardAvoiding + scroll on focus)
      </Text>
      <ScrollView ref={scrollRef} keyboardShouldPersistTaps="handled">
        {fields.map((f, i) => (
          <View key={f.id} style={styles.fieldRow}>
            <Text style={styles.fieldLabel}>{f.label}</Text>
            <TextInput
              style={styles.input}
              placeholder={f.label}
              ref={i === fields.length - 1 ? lastRef : undefined}
              onFocus={i === fields.length - 1 ? onFocusLast : undefined}
              returnKeyType="done"
            />
          </View>
        ))}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default function KeyboardForm() {
  const [showBad, setShowBad] = useState(true);

  return (
    <View>
      <View style={{ flexDirection: "row", gap: 12 }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Show bad form"
          accessibilityState={{ selected: showBad }}
          onPress={() => setShowBad(true)}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={({ pressed }) => ({
            opacity: pressed ? 0.7 : 1,
            paddingVertical: 6,
            paddingHorizontal: 8,
          })}
        >
          <Text style={styles.toggle}>Show bad</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Show good form"
          accessibilityState={{ selected: !showBad }}
          onPress={() => setShowBad(false)}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={({ pressed }) => ({
            opacity: pressed ? 0.7 : 1,
            paddingVertical: 6,
            paddingHorizontal: 8,
          })}
        >
          <Text style={styles.toggle}>Show good</Text>
        </Pressable>
      </View>
      {showBad ? <BadForm /> : <GoodForm />}
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 8,
  },
  demoTitle: {
    fontWeight: "700",
    marginBottom: 8,
  },
  fieldRow: {
    marginBottom: 12,
  },
  fieldLabel: {
    marginBottom: 6,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  toggle: {
    color: "#0b5cff",
    fontWeight: "700",
    marginRight: 12,
  },
});
