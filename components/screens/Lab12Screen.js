import React, { useState, useEffect } from "react";
import { Barometer, LightSensor } from "expo-sensors";

import LightSensorComponent from "../LightSensorComponent";

import { View, StyleSheet } from "react-native";
import BarometerComponent from "../BarometerComponent";

export default function Lab12Screen() {
  return (
    <View style={styles.sensor}>
      <LightSensorComponent />
      <BarometerComponent />
    </View>
  );
}

const styles = StyleSheet.create({
  sensor: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
});
