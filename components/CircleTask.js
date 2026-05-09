import React, { useState } from "react";
import {
  StyleSheet,
  View,
  TextInput,
  Pressable,
  Text,
  StatusBar,
} from "react-native";

export default function CircleTask({ settings }) {
  const [radius, setRadius] = useState("50");
  const [color, setColor] = useState(settings.primary);

  const numericRadius = Number(radius) || 0;

  const randomColor = () => {
    const random = Math.floor(Math.random() * 16777215).toString(16);
    setColor(`#${random.padStart(6, "0")}`);
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={randomColor}>
        <View style={styles.circle(color, numericRadius)}></View>
      </Pressable>

      <Text style={styles.text(settings.secondary, settings.fontFamily)}>
        Podaj promień koła
      </Text>

      <TextInput
        placeholder="promień"
        value={radius}
        onChangeText={setRadius}
        keyboardType="numeric"
        style={[
          {
            margin: 10,
            padding: 5,
            textAlignVertical: "top",
            width: "95%",
            borderWidth: 1,
            borderRadius: 5,
          },
          styles.text(settings.secondary, settings.fontFamily),
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  circle: (color, radius) => ({
    borderRadius: radius,
    borderWidth: 5,
    borderColor: color,
    width: radius * 2,
    height: radius * 2,
    padding: 5,
    margin: 20,
    backgroundColor: color,
  }),
  text: (color, fontFamily) => ({
    color: color,
    fontFamily: fontFamily,
  }),
});
