
import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { checkBackend } from "../services/api";

export default function BackendTestScreen() {
  const [result, setResult] = useState("Not tested yet");
  const [loading, setLoading] = useState(false);

  async function testConnection() {
    setLoading(true);
    setResult("Connecting...");

    try {
      const data = await checkBackend();
      setResult(`${data.status} — ${data.application}`);
    } catch (error) {
      setResult(
        error instanceof Error ? error.message : "Connection failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>OutfitAura Backend Test</Text>
      <Text style={styles.result}>{result}</Text>

      <Pressable
        onPress={testConnection}
        disabled={loading}
        style={styles.button}
      >
        <Text style={styles.buttonText}>
          {loading ? "Testing..." : "Test Connection"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#F8F7FC",
  },
  title: {
    fontSize: 23,
    fontWeight: "700",
    marginBottom: 20,
    color: "#12164A",
  },
  result: {
    fontSize: 16,
    marginBottom: 20,
    color: "#333333",
  },
  button: {
    backgroundColor: "#7040E8",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
