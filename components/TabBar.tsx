import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors } from "../constants/Colors";
import { Spacing } from "../constants/Styles";

interface TabBarProps {
  openFiles: string[];
  activeFile: string;
  onTabPress: (file: string) => void;
  onCloseTab: (file: string) => void;
}

const TabBar = ({ openFiles, activeFile, onTabPress, onCloseTab }: TabBarProps) => {
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {openFiles.map((file) => (
          <TouchableOpacity
            key={file}
            style={[styles.tab, activeFile === file && styles.activeTab]}
            onPress={() => onTabPress(file)}
          >
            <Text style={styles.tabText}>{file}</Text>
            <TouchableOpacity onPress={() => onCloseTab(file)} style={styles.closeIcon}>
              <Feather name="x" size={16} color={Colors.dark.textSecondary} />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: Colors.dark.surface,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRightWidth: 1,
    borderRightColor: Colors.dark.background,
  },
  activeTab: {
    backgroundColor: Colors.dark.background,
  },
  tabText: {
    color: Colors.dark.text,
  },
  closeIcon: {
    marginLeft: Spacing.sm,
  },
});

export default TabBar;
