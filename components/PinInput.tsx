import React, { useRef, useState } from "react";
import { TextInput, StyleSheet, Pressable } from "react-native";
import { Colors } from "../constants/Colors";
import { Spacing } from "../constants/Styles";

interface Props {
  code: string;
  setCode: (code: string) => void;
  pinLength?: number;
}

const PinInput = ({ code, setCode, pinLength = 6 }: Props) => {
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const [focusedIndex, setFocusedIndex] = useState(-1);

  const handleInputChange = (text: string, index: number) => {
    const newCode = code.split("");
    newCode[index] = text;
    setCode(newCode.join(""));

    if (text.length === 1 && index < pinLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && code[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const renderInputs = () => {
    const inputs = [];
    for (let i = 0; i < pinLength; i++) {
      const isFocused = focusedIndex === i;
      inputs.push(
        <TextInput
          key={i}
          ref={(ref) => {
            inputRefs.current[i] = ref;
          }}
          style={[styles.input, isFocused && styles.inputFocused]}
          maxLength={1}
          keyboardType="numeric"
          onChangeText={(text) => handleInputChange(text, i)}
          onKeyPress={(e) => handleKeyPress(e, i)}
          onFocus={() => setFocusedIndex(i)}
          onBlur={() => setFocusedIndex(-1)}
          value={code[i] || ""}
          selectionColor={Colors.dark.primary}
        />,
      );
    }
    return inputs;
  };

  return (
    <Pressable
      style={styles.container}
      onPress={() => inputRefs.current[0]?.focus()}>
      {renderInputs()}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  input: {
    width: 48,
    height: 60,
    borderRadius: Spacing.sm,
    backgroundColor: Colors.dark.surface,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.dark.text,
    borderWidth: 2,
    borderColor: Colors.dark.surface,
  },
  inputFocused: {
    borderColor: Colors.dark.primary,
  },
});

export default PinInput;
