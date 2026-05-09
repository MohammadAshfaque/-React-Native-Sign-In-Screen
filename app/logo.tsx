import { StyleSheet, View } from "react-native";
import React from "react";

const Logo = () => {
  return (
    <View style={styles.logoContainer}>
      <View style={styles.vertical} />

      <View style={styles.middleRow}>
        <View style={styles.horizontal} />
        <View style={styles.horizontal} />
      </View>

      <View style={styles.vertical} />
    </View>
  );
};

export default Logo;

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
  },

  vertical: {
    width: 16,
    height: 24,
    backgroundColor: "#7ED321",
    borderRadius: 20,
  },

  horizontal: {
    width: 24,
    height: 16,
    backgroundColor: "#7ED321",
    borderRadius: 20,
  },

  middleRow: {
    flexDirection: "row",
    marginVertical: -2,
    gap: 8,
  },
});