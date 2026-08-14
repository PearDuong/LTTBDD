import React, { useState } from "react";
import {
    Button,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

type FormState = {
  name: string;
  id: string;
  email: string;
  summary: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const MAX_SUMMARY = 200;

function validate(values: FormState): Errors {
  const e: Errors = {};

  const name = values.name ?? "";
  if (name.trim().length === 0) {
    e.name = "Please enter your full name (cannot be blank or only spaces).";
  } else if (name.length < 2) {
    e.name = "Name is too short — use at least 2 characters.";
  }

  const id = values.id ?? "";
  // ID: allow alphanumeric and hyphen, 4-10 chars
  if (!/^[A-Za-z0-9-]{4,10}$/.test(id)) {
    e.id =
      "ID must be 4–10 characters, letters/numbers or hyphens only (no spaces). Example: COURSE-1";
  }

  const email = values.email ?? "";
  // simple email regex
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    e.email = "Enter a valid email address, for example: name@example.com";
  }

  const summary = values.summary ?? "";
  if (summary.length > MAX_SUMMARY) {
    const extra = summary.length - MAX_SUMMARY;
    e.summary = `Summary is too long by ${extra} characters. Shorten to ${MAX_SUMMARY} characters or less.`;
  } else if (summary.trim().length === 0) {
    e.summary = "Please add a short summary of your issue or feedback.";
  }

  return e;
}

export default function ValidationForm() {
  const [values, setValues] = useState<FormState>({
    name: "",
    id: "",
    email: "",
    summary: "",
  });
  const [errors, setErrors] = useState<Errors>({});

  const update = (k: keyof FormState, v: string) =>
    setValues((s) => ({ ...s, [k]: v }));

  const onSubmit = () => {
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length === 0) {
      console.log("[ValidationForm] Submit PASS", values);
    } else {
      console.warn("[ValidationForm] Submit FAIL", e);
    }
  };

  const fillCase = (caseName: string) => {
    switch (caseName) {
      case "spaces-name":
        setValues({
          name: "   ",
          id: "ABC1",
          email: "user@example.com",
          summary: "Short summary",
        });
        break;
      case "bad-id":
        setValues({
          name: "Alice",
          id: "12 34",
          email: "user@example.com",
          summary: "Short summary",
        });
        break;
      case "bad-email":
        setValues({
          name: "Bob",
          id: "USER1",
          email: "not-an-email",
          summary: "Short summary",
        });
        break;
      case "long-summary":
        setValues({
          name: "Carol",
          id: "C-123",
          email: "carol@example.com",
          summary: "x".repeat(MAX_SUMMARY + 25),
        });
        break;
      default:
        setValues({ name: "", id: "", email: "", summary: "" });
    }
    setErrors({});
  };

  return (
    <View>
      <Text style={styles.title}>
        Exercise 9 — Field-level actionable errors
      </Text>
      <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.row}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            accessibilityLabel="Full name"
            style={styles.input}
            value={values.name}
            onChangeText={(t) => update("name", t)}
            placeholder="Full name"
          />
          {errors.name ? (
            <Text accessibilityLiveRegion="polite" style={styles.error}>
              {errors.name}
            </Text>
          ) : null}
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>ID</Text>
          <TextInput
            accessibilityLabel="Course ID"
            style={styles.input}
            value={values.id}
            onChangeText={(t) => update("id", t)}
            placeholder="ID (4-10 chars)"
          />
          {errors.id ? (
            <Text accessibilityLiveRegion="polite" style={styles.error}>
              {errors.id}
            </Text>
          ) : null}
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            accessibilityLabel="Email address"
            style={styles.input}
            value={values.email}
            onChangeText={(t) => update("email", t)}
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {errors.email ? (
            <Text accessibilityLiveRegion="polite" style={styles.error}>
              {errors.email}
            </Text>
          ) : null}
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Summary</Text>
          <TextInput
            accessibilityLabel={`Summary (max ${MAX_SUMMARY} characters)`}
            style={[styles.input, styles.multiline]}
            value={values.summary}
            onChangeText={(t) => update("summary", t)}
            placeholder={`Short summary (max ${MAX_SUMMARY} chars)`}
            multiline
          />
          {errors.summary ? (
            <Text accessibilityLiveRegion="polite" style={styles.error}>
              {errors.summary}
            </Text>
          ) : null}
        </View>

        <View style={styles.buttonRow}>
          <Button title="Submit" onPress={onSubmit} />
          <Button
            title="Spaces-only name"
            onPress={() => fillCase("spaces-name")}
          />
          <Button title="Malformed ID" onPress={() => fillCase("bad-id")} />
          <Button title="Bad email" onPress={() => fillCase("bad-email")} />
          <Button
            title="Overlong summary"
            onPress={() => fillCase("long-summary")}
          />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: "700", fontSize: 18, marginBottom: 8 },
  container: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 8,
  },
  row: { marginBottom: 12 },
  label: { fontWeight: "600", marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderRadius: 6,
  },
  multiline: { minHeight: 80, textAlignVertical: "top" },
  error: { color: "#b00020", marginTop: 6 },
  buttonRow: { flexDirection: "row", gap: 8, flexWrap: "wrap", marginTop: 8 },
});
