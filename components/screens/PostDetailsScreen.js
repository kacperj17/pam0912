import { View, Text, Pressable, StyleSheet } from "react-native";
import { messages } from "../../data/messages";

export const PostDetailsScreen = ({ navigation, route }) => {
  const { postId } = route.params;
  const message = messages.find((m) => m.id === postId);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Temat</Text>
        <Text style={styles.title}>{message.subject}</Text>

        <Text style={styles.label}>Od</Text>
        <Text style={styles.text}>{message.from}</Text>

        <Text style={styles.label}>Treść wiadomości</Text>
        <Text style={styles.content}>{message.content}</Text>
      </View>

      <Pressable style={styles.button} onPress={() => navigation.popToTop()}>
        <Text style={styles.buttonText}>Wróć do strony głównej</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    padding: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginTop: 20,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#8A8F98",
    textTransform: "uppercase",
    marginTop: 12,
    marginBottom: 4,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#222",
  },

  text: {
    fontSize: 16,
    color: "#333",
  },

  content: {
    fontSize: 17,
    color: "#333",
    lineHeight: 24,
    marginTop: 4,
  },

  button: {
    marginTop: 24,
    backgroundColor: "#2196F3",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    textTransform: "uppercase",
  },
});
