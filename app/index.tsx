import React, { useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { Colors } from "../constants/Colors";
import { Spacing, AppStyles } from "../constants/Styles";
import PinInput from "../components/PinInput";
import { useRouter } from "expo-router";

const recentSessions = [
  { name: "my-app", time: "2시간 전" },
  { name: "api-server", time: "어제" },
];

const Onboarding = () => {
  const [code, setCode] = useState("");
  const router = useRouter();

  const handleConnect = () => {
    router.push({
      pathname: "/codespace/editor",
      params: { pin: code },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Feather name="smartphone" size={48} color={Colors.dark.primary} />
          <Text style={styles.title}>폰코딩</Text>
          <Text style={styles.subtitle}>언제 어디서나 코딩</Text>
        </View>

        <View style={styles.pinContainer}>
          <Text style={styles.pinLabel}>PIN 입력</Text>
          <PinInput code={code} setCode={setCode} />
        </View>

        <TouchableOpacity
          style={styles.connectButton}
          onPress={handleConnect}
          disabled={code.length !== 6}>
          <Text style={styles.connectButtonText}>연결하기</Text>
        </TouchableOpacity>

        <View style={styles.recentSessionsContainer}>
          <Text style={styles.recentSessionsTitle}>최근 세션:</Text>
          {recentSessions.map((session, index) => (
            <View key={index} style={styles.sessionItem}>
              <Text style={styles.sessionName}>• {session.name}</Text>
              <Text style={styles.sessionTime}>{session.time}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  title: {
    ...AppStyles.title,
    fontSize: 40,
    marginTop: Spacing.md,
  },
  subtitle: {
    ...AppStyles.subtitle,
    marginTop: Spacing.sm,
  },
  pinContainer: {
    width: "100%",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  pinLabel: {
    color: Colors.dark.text,
    fontSize: 16,
    marginBottom: Spacing.md,
  },
  connectButton: {
    backgroundColor: Colors.dark.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: Spacing.sm,
    width: "100%",
    alignItems: "center",
  },
  connectButtonText: {
    color: Colors.dark.background,
    fontSize: 18,
    fontWeight: "bold",
  },
  recentSessionsContainer: {
    width: "100%",
    marginTop: Spacing.xl,
  },
  recentSessionsTitle: {
    color: Colors.dark.text,
    fontSize: 16,
    marginBottom: Spacing.md,
  },
  sessionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: Colors.dark.surface,
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  sessionName: {
    color: Colors.dark.text,
  },
  sessionTime: {
    color: Colors.dark.textSecondary,
  },
});

export default Onboarding;
