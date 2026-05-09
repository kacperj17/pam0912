import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Modal,
  Pressable,
} from "react-native";

export default function SettingsPanel({ settings, onSave }) {
  const [visible, setVisible] = useState(false);

  const [primary, setPrimary] = useState(settings.primary);
  const [secondary, setSecondary] = useState(settings.secondary);
  const [teriary, setTeriary] = useState(settings.teriary);
  const [fontFamily, setFontFamily] = useState(settings.fontFamily);

  const saveSettings = () => {
    onSave({ primary, secondary, teriary, fontFamily });
    setVisible(false);
  };

  const themeText = {
    color: teriary,
    fontFamily,
  };

  return (
    <View>
      <Pressable
        style={[styles.optionsButton, { backgroundColor: secondary }]}
        onPress={() => setVisible(true)}
      >
        <Text
          style={[styles.optionsButtonText, { color: teriary, fontFamily }]}
        >
          ⚙️ Opcje
        </Text>
      </Pressable>

      <Modal visible={visible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalBox,
              {
                backgroundColor: secondary,
                borderColor: teriary,
              },
            ]}
          >
            <Text style={[styles.title, themeText]}>Ustawienia aplikacji</Text>

            <Text style={themeText}>Primary</Text>
            <TextInput
              style={[
                styles.input,
                {
                  color: secondary,
                  borderColor: teriary,
                  fontFamily,
                  backgroundColor: "#fff",
                },
              ]}
              value={primary}
              onChangeText={setPrimary}
              placeholderTextColor={secondary}
            />

            <Text style={themeText}>Secondary</Text>
            <TextInput
              style={[
                styles.input,
                {
                  color: secondary,
                  borderColor: teriary,
                  fontFamily,
                  backgroundColor: "#fff",
                },
              ]}
              value={secondary}
              onChangeText={setSecondary}
              placeholderTextColor={secondary}
            />

            <Text style={themeText}>Teriary</Text>
            <TextInput
              style={[
                styles.input,
                {
                  color: secondary,
                  borderColor: teriary,
                  fontFamily,
                  backgroundColor: "#fff",
                },
              ]}
              value={teriary}
              onChangeText={setTeriary}
              placeholderTextColor={secondary}
            />

            <Text style={themeText}>Czcionka</Text>

            <View style={styles.buttonGroup}>
              <Button
                title="Cause"
                color={teriary}
                onPress={() => setFontFamily("CauseRegular")}
              />
              <Button
                title="Montserrat"
                color={teriary}
                onPress={() => setFontFamily("MontserratRegular")}
              />
              <Button
                title="Arimo"
                color={teriary}
                onPress={() => setFontFamily("ArimoRegular")}
              />
            </View>

            <Button
              title="Zatwierdź ustawienia"
              color={primary}
              onPress={saveSettings}
            />

            <View style={styles.closeButton}>
              <Button
                title="Zamknij"
                color={secondary}
                onPress={() => setVisible(false)}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  optionsButton: {
    padding: 12,
    borderRadius: 8,
  },

  optionsButtonText: {
    fontSize: 16,
    fontWeight: "bold",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
    justifyContent: "center",
  },

  modalBox: {
    width: "90%",
    borderRadius: 12,
    padding: 20,
    gap: 8,
    borderWidth: 3,
  },

  title: {
    fontSize: 22,
    marginBottom: 10,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 8,
  },

  buttonGroup: {
    gap: 6,
    marginBottom: 10,
  },

  closeButton: {
    marginTop: 10,
  },
});
