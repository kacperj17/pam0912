import { View, Text, StyleSheet } from "react-native";
import Card2Heart from "../Card2Heart";
import Card4Spade from "../Card4Spade";

export default function FlexCardScreen() {
  return (
    <View style={styles.container}>
      <Card2Heart />
      <Card4Spade />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-evenly",
    padding: 24,
  },
});
