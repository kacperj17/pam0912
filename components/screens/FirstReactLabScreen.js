import { useFonts } from "expo-font";
import { useState } from "react";
import { StyleSheet, View, ImageBackground, Text } from "react-native";

import { StatusBar } from "expo-status-bar";
import Ionicons from "@expo/vector-icons/Ionicons";

import { DefaultSettings } from "../../colors/Colors";
import CircleTask from "../CircleTask";
import Header from "../Header";
import Settings from "../Settings";

export default function FirstReactLabScreen() {
  const [settings, setSettings] = useState({
    primary: DefaultSettings.primary,
    secondary: DefaultSettings.secondary,
    teriary: DefaultSettings.teriary,
    fontFamily: DefaultSettings.fontFamily,
  });

  const [loaded] = useFonts({
    CauseRegular: require("../../assets/fonts/Cause-Regular.ttf"),
    MontserratRegular: require("../../assets/fonts/Montserrat-Regular.ttf"),
    ArimoRegular: require("../../assets/fonts/Arimo-Regular.ttf"),
  });

  if (!loaded) {
    return null;
  }

  // const [on, setOn] = useState(false);
  // const [text, setText] = useState("Marek");

  return (
    <ImageBackground
      source={require("../../assets/images/ideis-logo.png")}
      style={styles.background}
      resizeMode="contain"
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <Header size={35} settings={settings}>
            <Ionicons name="home" color={settings.teriary} size={24} /> Index
          </Header>
        </View>

        <View style={styles.contentContainer}>
          <CircleTask settings={settings} />
        </View>

        <View style={styles.settingsContainer}>
          <Settings settings={settings} onSave={setSettings} />
        </View>

        <StatusBar style="auto" />
      </View>
    </ImageBackground>

    /* 
      <Text style={{ fontWeight: "bold" }}>{text}</Text>
      <Button
        title="Click"
        onPress={() => {
          setText("Karol");
        }}
        color={"darkblue"}
        accessibilityLabel="Learn more about this purple button"
      />

      <TextInput
        placeholder="placeholder"
        multiline
        editable={true}
        numberOfLines={4}
        autoFocus={true}
        keyboardType="default"
        autoCorrect={true}
        style={{
          padding: 5,
          textAlignVertical: "top",
          width: "95%",
          borderWidth: 1,
          borderRadius: 5,
        }}
      />

      <Image
        source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
        style={{ width: 50, height: 150, resizeMode: "stretch" }}
      />

      <Switch
        onValueChange={() => setOn((state) => !state)}
        value={on}
        thumbColor={"red"}
      /> 
    */
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
    margin: 5,
  },

  backgroundImage: {
    opacity: 0.12,
  },

  container: {
    flex: 1,
    backgroundColor: "transparent",
  },

  headerContainer: {
    paddingTop: 60,
    alignItems: "left",
  },

  contentContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  settingsContainer: {
    paddingBottom: 30,
    alignItems: "center",
  },
});
