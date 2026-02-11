import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors } from "../constants/Colors";
import { Spacing } from "../constants/Styles";

const fileTreeData = [
  {
    type: "folder",
    name: "src",
    children: [
      { type: "file", name: "App.tsx" },
      { type: "file", name: "index.tsx" },
      {
        type: "folder",
        name: "components",
        children: [{ type: "file", name: "Header.tsx" }],
      },
    ],
  },
  { type: "folder", name: "public", children: [] },
  { type: "file", name: "package.json" },
  { type: "file", name: "README.md" },
];

const FileTree = () => {
  const renderTree = (nodes: any[], level = 0) => {
    return nodes.map((node) => (
      <View key={node.name} style={{ marginLeft: level * Spacing.md }}>
        <View style={styles.node}>
          <Feather
            name={node.type === "folder" ? "folder" : "file-text"}
            size={20}
            color={Colors.dark.textSecondary}
          />
          <Text style={styles.nodeName}>{node.name}</Text>
        </View>
        {node.children && renderTree(node.children, level + 1)}
      </View>
    ));
  };

  return (
    <ScrollView>
      <View style={styles.container}>{renderTree(fileTreeData)}</View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
  },
  node: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
  nodeName: {
    color: Colors.dark.text,
    marginLeft: Spacing.sm,
    fontSize: 16,
  },
});

export default FileTree;
