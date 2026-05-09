import { StyleSheet, Text, Image, View } from "react-native";

export default function Header({ children, size, settings }) {
  return (
    <Text
      style={[styles.header(size, settings.secondary, settings.fontFamily)]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  header: (x, color, fontFamily) => ({
    fontSize: x,
    lineHeight: x,
    marginTop: -6,
    fontFamily: fontFamily,
    color: color,
  }),
});
