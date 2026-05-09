import { View, Text, StyleSheet } from "react-native";

export default function Card2Heart() {
  return (
    <View style={styles.card}>
      <Text style={{ flex: 1 }}>2</Text>
      <Text style={{ fontSize: 9 }}>♥</Text>
      <View
        style={{
          flex: 4,
          flexDirection: "column",
          padding: 10,
          alignContent: "center",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text>♥</Text>
        <Text style={{ transform: [{ rotate: "180deg" }] }}>♥</Text>
      </View>
      <View
        style={{
          flex: 1,
          alignItems: "flex-start",
          flexDirection: "column",
          transform: [{ rotate: "180deg" }],
        }}
      >
        <Text>2</Text>
        <Text style={{ fontSize: 9 }}>♥</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 2 * 63,
    padding: 5,
    color: "red",
    flexDirection: "column",
    alignContent: "flex-start",
    justifyContent: "space-between",
    height: 2 * 88,
    borderWidth: 2,
    borderColor: "black",
    borderStyle: "solid",
    borderRadius: 5,
  },
});
