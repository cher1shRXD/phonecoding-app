import React from "react";
import { TextInput, StyleSheet, ScrollView } from "react-native";
import { Colors } from "../constants/Colors";
import { Spacing } from "../constants/Styles";

interface CodeEditorProps {
  content: string;
  onContentChange: (content: string) => void;
}

const CodeEditor = ({ content, onContentChange }: CodeEditorProps) => {
  return (
    <ScrollView style={styles.container}>
      <TextInput
        style={styles.textInput}
        multiline
        value={content}
        onChangeText={onContentChange}
        selectionColor={Colors.dark.primary}
        autoCapitalize="none"
        autoCorrect={false}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  textInput: {
    flex: 1,
    color: Colors.dark.text,
    fontSize: 16,
    fontFamily: "monospace", // Use a monospace font
    padding: Spacing.md,
    textAlignVertical: "top",
  },
});

export default CodeEditor;
