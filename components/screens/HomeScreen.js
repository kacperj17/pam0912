import { View, Text, Pressable, StyleSheet } from "react-native";

export const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate("FirstLab")}
      >
        <Text style={styles.buttonText}>Laboratorium 9 i 10</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate("Posts")}
      >
        <Text style={styles.buttonText}>Lista wiadomości</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate("LabTwelve")}
      >
        <Text style={styles.buttonText}>Laboratorium 12</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate("FlexCards")}
      >
        <Text style={styles.buttonText}>Laboratorium 12 - Flex Cards</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 16,
  },

  button: {
    width: "100%",
    backgroundColor: "#2563EB",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
    elevation: 4,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
});
