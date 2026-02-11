import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  useWindowDimensions,
  Text,
  Pressable,
} from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import Header from "../../components/Header";
import FileTree from "../../components/FileTree";
import TabBar from "../../components/TabBar";
import CodeEditor from "../../components/CodeEditor";
import RightPanelMenu from "../../components/RightPanelMenu";
import Terminal from "../../components/Terminal";
import Copilot from "../../components/Copilot";
import { Colors } from "../../constants/Colors";
import { Spacing } from "../../constants/Styles";

const mockFileContents = {
  "App.tsx": `import React from 'react';\n\nconst App = () => {\n  return <div>Hello World</div>;\n};\n\nexport default App;`,
  "index.tsx": `import React from 'react';\nimport ReactDOM from 'react-dom';\nimport App from './App';\n\nReactDOM.render(<App />, document.getElementById('root'));`,
};

type RightPanelContentView = "terminal" | "copilot";

const EditorScreen = () => {
  const { width } = useWindowDimensions();
  const leftDrawerWidth = width * 0.9;
  const rightPanelWidth = width * 0.9;

  const [isLeftDrawerOpen, setIsLeftDrawerOpen] = useState(false);
  const [isRightDrawerOpen, setIsRightDrawerOpen] = useState(false);
  const [activeRightPanelTab, setActiveRightPanelTab] =
    useState<RightPanelContentView>("terminal");

  const leftDrawerTranslateX = useSharedValue(-leftDrawerWidth);
  const rightPanelTranslateX = useSharedValue(rightPanelWidth);

  const [openFiles, setOpenFiles] = useState(["App.tsx", "index.tsx"]);
  const [activeFile, setActiveFile] = useState("App.tsx");
  const [fileContents, setFileContents] = useState(mockFileContents);

  useEffect(() => {
    leftDrawerTranslateX.value = withTiming(isLeftDrawerOpen ? 0 : -leftDrawerWidth);
    rightPanelTranslateX.value = withTiming(
      isRightDrawerOpen ? 0 : width
    );
  }, [
    isLeftDrawerOpen,
    isRightDrawerOpen,
    leftDrawerWidth,
    rightPanelWidth,
    width,
    leftDrawerTranslateX,
    rightPanelTranslateX,
  ]);

  const animatedLeftDrawerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: leftDrawerTranslateX.value }],
    };
  });

  const animatedRightPanelStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: rightPanelTranslateX.value }],
    };
  });

  // animatedContentStyle removed

  const handleContentChange = (content: string) => {
    if (activeFile) {
      setFileContents({ ...fileContents, [activeFile]: content });
    }
  };

  const handleCloseTab = (fileToClose: string) => {
    const index = openFiles.indexOf(fileToClose);
    const newOpenFiles = openFiles.filter((file) => file !== fileToClose);
    setOpenFiles(newOpenFiles);

    if (activeFile === fileToClose) {
      if (newOpenFiles.length > 0) {
        setActiveFile(newOpenFiles[Math.max(0, index - 1)]);
      } else {
        setActiveFile("");
      }
    }
  };

  const renderRightPanelContent = () => {
    switch (activeRightPanelTab) {
      case "terminal":
        return <Terminal />;
      case "copilot":
        return <Copilot />;
      default:
        return null;
    }
  };

  const closeAllDrawers = () => {
    setIsLeftDrawerOpen(false);
    setIsRightDrawerOpen(false);
  };

  return (
    <View style={styles.container}>
      <Header
        projectName="my-app"
        onMenuPress={() => {
          setIsLeftDrawerOpen(!isLeftDrawerOpen);
          setIsRightDrawerOpen(false); // Close right if left opens
        }}
        onRightPanelPress={() => {
          setIsRightDrawerOpen(!isRightDrawerOpen);
          setIsLeftDrawerOpen(false); // Close left if right opens
        }}
      />
      {/* Main Content */}
      <View style={styles.content}>
        <TabBar
          openFiles={openFiles}
          activeFile={activeFile}
          onTabPress={setActiveFile}
          onCloseTab={handleCloseTab}
        />
        {activeFile ? (
          <CodeEditor
            content={
              fileContents[activeFile as keyof typeof fileContents] || ""
            }
            onContentChange={handleContentChange}
          />
        ) : (
          <View style={styles.noFileOpen}>
            <Text style={{ color: Colors.dark.text }}>No file open</Text>
          </View>
        )}
      </View>

      {/* Left Drawer for File Tree */}
      <Animated.View
        style={[styles.leftDrawer, { width: leftDrawerWidth }, animatedLeftDrawerStyle]}
      >
        <FileTree />
      </Animated.View>

      {/* Right Drawer for Terminal/Copilot */}
      <Animated.View
        style={[styles.rightDrawer, { width: rightPanelWidth }, animatedRightPanelStyle]}
      >
        <RightPanelMenu
          onSelectView={setActiveRightPanelTab}
          activeView={activeRightPanelTab}
        />
        <View style={styles.rightPanelContent}>
          {renderRightPanelContent()}
        </View>
      </Animated.View>

      {(isLeftDrawerOpen || isRightDrawerOpen) && (
        <Pressable style={styles.overlay} onPress={closeAllDrawers} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  leftDrawer: {
    position: "absolute",
    top: 60,
    bottom: 0,
    left: 0,
    zIndex: 200,
    backgroundColor: Colors.dark.surface,
    borderRightWidth: 1,
    borderRightColor: Colors.dark.background,
    paddingTop: Spacing.md,
  },
  rightDrawer: {
    position: "absolute",
    top: 60,
    bottom: 0,
    right: 0,
    zIndex: 200,
    backgroundColor: Colors.dark.surface,
    borderLeftWidth: 1,
    borderLeftColor: Colors.dark.background,
  },
  rightPanelContent: {
    flex: 1,
  },
  content: {
    flex: 1,
    // zIndex: 100, // Removed
  },
  noFileOpen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 150, // Lower than drawers
  },
});

export default EditorScreen;
