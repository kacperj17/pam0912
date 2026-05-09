import React, { useState, useEffect } from "react";
import { Barometer } from "expo-sensors";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";

export default function BarometerComponent() {
  const [{ pressure }, setData] = useState({
    pressure: 0,
  });
  const [subscription, setSubscription] = useState(null);

  const toggleListener = () => {
    subscription ? unsubscribe() : subscribe();
  };

  const subscribe = () => {
    setSubscription(Barometer.addListener(setData));
  };

  const unsubscribe = () => {
    subscription && subscription.remove();
    setSubscription(null);
  };

  return (
    <View style={styles.sensor}>
      <Text style={styles.title}>Barometer</Text>

      <Text style={styles.value}>Pressure: {pressure} hPa</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={toggleListener} style={styles.button}>
          <Text style={styles.buttonText}>Toggle</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sensor: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#222",
    marginBottom: 12,
  },

  value: {
    fontSize: 18,
    color: "#444",
    marginBottom: 24,
    textAlign: "center",
  },

  buttonContainer: {
    width: "100%",
    alignItems: "center",
  },

  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    minWidth: 160,
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
    elevation: 4,
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
});
