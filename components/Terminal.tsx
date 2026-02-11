import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, ScrollView } from "react-native";

import { Feather } from "@expo/vector-icons";
import { Spacing } from "@/constants/Styles";
import { Colors } from "@/constants/Colors";

const Terminal = () => {
  const [history, setHistory] = useState([
    "VITE v4.0.0  ready in 234 ms",
    "➜ Local: http://local..",
  ]);
  const [command, setCommand] = useState("");

  const handleCommand = () => {
    const newHistory = [...history, `$ ${command}`];
    // Mock output
    if (command === "ls") {
      newHistory.push("src  public  package.json");
    } else if (command === "clear") {
        setHistory([]);
        setCommand("");
        return
    }
    else {
      newHistory.push(`zsh: command not found: ${command}`);
    }
    setHistory(newHistory);
    setCommand("");
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.historyContainer}>
        {history.map((line, index) => (
          <Text key={index} style={styles.historyText}>
            {line}
          </Text>
        ))}
        <View style={styles.inputContainer}>
          <Feather name="chevron-right" size={20} color={Colors.dark.primary} />
          <TextInput
            style={styles.input}
            value={command}
            onChangeText={setCommand}
            onSubmitEditing={handleCommand}
            autoCapitalize="none"
            autoCorrect={false}
            selectionColor={Colors.dark.primary}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: Spacing.sm,
  },
  historyContainer: {
    flex: 1,
  },
  historyText: {
    color: Colors.dark.text,
    fontFamily: "monospace",
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    color: Colors.dark.text,
    fontFamily: "monospace",
    fontSize: 16,
    paddingVertical: Spacing.sm,
  },
});

export default Terminal;
