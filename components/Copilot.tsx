import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";
import { Spacing } from "@/constants/Styles";

const Copilot = () => {
  const [messages, setMessages] = useState([
    { from: "ai", text: "안녕하세요! 무엇을 도와드릴까요?" },
    { from: "user", text: "이 코드를 리팩토링해줘" },
    {
      from: "ai",
      text: "네, 다음과 같이 변경할 수 있습니다. \n```javascript\nconst a = 1;\n```",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim().length === 0) return;
    const newMessages = [...messages, { from: "user", text: input }];
    // Mock AI response
    newMessages.push({ from: "ai", text: "죄송합니다. 아직 생각 중입니다." });
    setMessages(newMessages);
    setInput("");
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.chatContainer}>
        {messages.map((msg, index) => (
          <View
            key={index}
            style={[
              styles.message,
              msg.from === "user" ? styles.user : styles.ai,
            ]}
          >
            <Text style={styles.messageText}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="메시지 입력..."
          placeholderTextColor={Colors.dark.textSecondary}
        />
        <TouchableOpacity onPress={handleSend}>
          <Feather name="send" size={24} color={Colors.dark.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
    padding: Spacing.md,
  },
  chatContainer: {
    flex: 1,
  },
  message: {
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    marginBottom: Spacing.md,
    maxWidth: "80%",
  },
  user: {
    backgroundColor: Colors.dark.primary,
    alignSelf: "flex-end",
  },
  ai: {
    backgroundColor: Colors.dark.surface,
    alignSelf: "flex-start",
  },
  messageText: {
    color: Colors.dark.text,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: Colors.dark.surface,
    paddingTop: Spacing.md,
  },
  input: {
    flex: 1,
    color: Colors.dark.text,
    height: 40,
    backgroundColor: Colors.dark.surface,
    borderRadius: Spacing.sm,
    paddingHorizontal: Spacing.md,
    marginRight: Spacing.md,
  },
});

export default Copilot;
