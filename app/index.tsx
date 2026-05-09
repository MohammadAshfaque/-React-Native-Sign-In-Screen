import { Text, View, TextInput, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Logo from "./logo";
import { useState } from "react";

export default function Index() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <Logo />

      <View style={styles.headingContainer}>
        <Text style={styles.heading}>Sign In</Text>

        <Text style={styles.subHeading}>Let's experience the joy of AI</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Email Address</Text>

        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={22} color="black" />

          <TextInput
            placeholder="jhon@gmail.com"
            placeholderTextColor="gray"
            style={styles.input}
          />
        </View>

        <Text style={styles.label}>Password</Text>

        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={22} color="black" />

          <TextInput
            placeholder="Enter your password..."
            placeholderTextColor="gray"
            secureTextEntry={!showPassword}
            style={styles.input}
          />

          <Ionicons
            name={showPassword ? "eye-outline" : "eye-off-outline"}
            size={22}
            color="gray"
            onPress={() => setShowPassword(!showPassword)}
          />
        </View>
      </View>

      <View style={{ width: "90%" }}>
        <Pressable style={styles.signinButton}>
          <Text style={styles.signinText}>Sign In</Text>
          <Ionicons name="arrow-forward" size={20} color="white" />
        </Pressable>
      </View>

      <View style={styles.socialContainer}>
        <View style={styles.iconBox}>
          <Ionicons name="logo-facebook" size={28} color="#1877F2" />
        </View>

        <View style={styles.iconBox}>
          <Ionicons name="logo-google" size={28} color="#DB4437" />
        </View>

        <View style={styles.iconBox}>
          <Ionicons name="logo-instagram" size={28} color="#E4405F" />
        </View>
      </View>

      <View style={styles.footerContainer}>
        <Text style={styles.footerText}>
          Don't have an account? <Text style={styles.signupText}>Sign Up.</Text>
        </Text>

        <Text style={styles.forgotText}>Forgot your password?</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 30,
  },

  headingContainer: {
    marginTop: 20,
    alignItems: "center",
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
  },

  subHeading: {
    marginTop: 7,
    color: "gray",
  },

  formContainer: {
    width: "90%",
    marginTop: 50,
  },

  label: {
    fontWeight: "bold",
    marginBottom: 9,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingHorizontal: 15,
    marginBottom: 20,
  },

  input: {
    flex: 1,
    padding: 15,
    fontSize: 16,
  },

  signinButton: {
    backgroundColor: "#7ED321",
    borderRadius: 20,
    paddingVertical: 15,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },

  signinText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
  },

  socialContainer: {
    flexDirection: "row",
    gap: 20,
    marginTop: 40,
  },

  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
  },

  footerContainer: {
    marginTop: 30,
    alignItems: "center",
    gap: 10,
  },

  footerText: {
    color: "black",
    fontSize: 15,
  },

  signupText: {
    color: "#7ED321",
    fontWeight: "bold",
    textDecorationLine: "underline",
  },

  forgotText: {
    color: "#7ED321",
    fontWeight: "bold",
    fontSize: 15,
    textDecorationLine: "underline",
  },
});
