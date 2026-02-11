import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors } from "../constants/Colors";
import { Spacing } from "../constants/Styles";
import { SafeAreaView } from "react-native-safe-area-context";

interface HeaderProps {
  projectName: string;
  onMenuPress: () => void;
  onRightPanelPress: () => void;
}

const Header = ({
  projectName,
  onMenuPress,
  onRightPanelPress,
}: HeaderProps) => {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <TouchableOpacity onPress={onMenuPress}>
          <Feather name="menu" size={24} color={Colors.dark.text} />
        </TouchableOpacity>
        <Text style={styles.projectName}>{projectName}</Text>
        <TouchableOpacity onPress={onRightPanelPress}>
          <Feather name="tool" size={24} color={Colors.dark.text} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: Colors.dark.surface,
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dark.background,
  },
  projectName: {
    color: Colors.dark.text,
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default Header;
