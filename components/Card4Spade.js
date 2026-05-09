import { View, Text, StyleSheet } from "react-native";

export default function Card4Spade() {
  return (
    <View style={styles.card}>
      <Text style={{ flex: 1 }}>4</Text>
      <Text style={{ fontSize: 9 }}>♠</Text>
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
        <View
          style={{
            width: "100%",
            padding: 10,
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <Text>♠</Text>
          <Text>♠</Text>
        </View>
        <View
          style={{
            width: "100%",
            padding: 10,
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-around",
            transform: [{ rotate: "180deg" }],
          }}
        >
          <Text>♠</Text>
          <Text>♠</Text>
        </View>
      </View>
      <View
        style={{
          flex: 1,
          alignItems: "flex-start",
          flexDirection: "column",
          transform: [{ rotate: "180deg" }],
        }}
      >
        <Text>4</Text>
        <Text style={{ fontSize: 9 }}>♠</Text>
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
