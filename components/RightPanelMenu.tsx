import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors } from "../constants/Colors";
import { Spacing } from "../constants/Styles";

interface RightPanelMenuProps {
  onSelectView: (view: "terminal" | "copilot") => void;
  activeView: "terminal" | "copilot";
}

const RightPanelMenu = ({ onSelectView, activeView }: RightPanelMenuProps) => {
  const MenuItem = ({
    icon,
    label,
    viewName,
  }: {
    icon: string;
    label: string;
    viewName: "terminal" | "copilot";
  }) => (
    <TouchableOpacity
      style={[
        styles.menuItem,
        activeView === viewName && styles.activeMenuItem,
      ]}
      onPress={() => onSelectView(viewName)}
    >
      <Feather
        name={icon as any}
        size={20}
        color={activeView === viewName ? Colors.dark.primary : Colors.dark.text}
      />
      <Text
        style={[
          styles.menuItemText,
          activeView === viewName && styles.activeMenuItemText,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <MenuItem icon="terminal" label="터미널" viewName="terminal" />
      <MenuItem icon="cpu" label="코파일럿" viewName="copilot" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dark.background,
    backgroundColor: Colors.dark.surface,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    borderRadius: Spacing.xs,
  },
  activeMenuItem: {
    backgroundColor: Colors.dark.background,
  },
  menuItemText: {
    color: Colors.dark.text,
    marginLeft: Spacing.sm,
    fontSize: 14,
  },
  activeMenuItemText: {
    color: Colors.dark.primary,
    fontWeight: "bold",
  },
});

export default RightPanelMenu;
