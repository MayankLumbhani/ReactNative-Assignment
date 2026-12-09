import { Text, View, Pressable, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import * as LocalAuthentication from "expo-local-authentication";
import { StyleSheet } from "react-native";

const accountNumber = 84578745;
const accountBalance = 5000;
const registeredNumber = 9844512;
const personalNote = "This is personal notes";

export default function HomeScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [authenticate, setAuthenticate] = useState(false);

  const deleteAuth = async () => {
    await AsyncStorage.clear();
    console.log("Storage cleared");
    router.replace("/login");
  };

  const getData = async () => {
    const storedName = await AsyncStorage.getItem("name");
    const storedEmail = await AsyncStorage.getItem("email");
    setName(storedName);
    setEmail(storedEmail);
  };

  useEffect(() => {
    getData();
  }, []);

  const unlockData = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    console.log("hasHardware : ", hasHardware);

    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    console.log("isEnrolled : ", isEnrolled);

    const types = LocalAuthentication.supportedAuthenticationTypesAsync();
    console.log("Types : ", types);

    const level = LocalAuthentication.getEnrolledLevelAsync();
    console.log("level", level);

    const result = await LocalAuthentication.authenticateAsync();
    console.log(result);

    if (result.success == true) {
      console.log("Authenticate successfully");
      setAuthenticate(true);
    }
  };

  const lockData = async () => {
    const result = await LocalAuthentication.cancelAuthenticate();
    console.log(result);

    setAuthenticate(false);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text style={styles.logo}>SecureVault</Text>
        <Text style={styles.subtitle}>Your personal secure space</Text>
      </View>

      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeTitle}>Welcome back!</Text>
        <Text style={styles.welcomeText}>
          Here are your registered details.
        </Text>

        <View style={styles.userInfo}>
          <Text style={styles.label}>Full Name</Text>
          <Text style={styles.value}>{name || "Not available"}</Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Email Address</Text>
          <Text style={styles.value}>{email || "Not available"}</Text>
        </View>
      </View>

      <View style={styles.securityCard}>
        <View style={styles.securityHeader}>
          <Text style={styles.securityTitle}>Protected Information</Text>
          <Text style={styles.securityIcon}>🔐</Text>
        </View>

        {!authenticate ? (
          <>
            <Text style={styles.lockedText}>
              Your sensitive information is currently locked. Authenticate to
              access it.
            </Text>

            <Pressable style={styles.unlockButton} onPress={unlockData}>
              <Text style={styles.unlockButtonText}>🔓 Unlock My Data</Text>
            </Pressable>
          </>
        ) : (
          <>
            <View style={styles.unlockedBadge}>
              <Text style={styles.unlockedText}>✓ Authenticated</Text>
            </View>

            <View style={styles.dataContainer}>
              <Text style={styles.label}>Account Number</Text>
              <Text style={styles.value}>{accountNumber}</Text>

              <View style={styles.divider} />

              <Text style={styles.label}>Account Balance</Text>
              <Text style={styles.balance}>₹{accountBalance}</Text>

              <View style={styles.divider} />

              <Text style={styles.label}>Registered Number</Text>
              <Text style={styles.value}>{registeredNumber}</Text>

              <View style={styles.divider} />

              <Text style={styles.label}>Personal Note</Text>
              <Text style={styles.value}>{personalNote}</Text>
            </View>

            <Pressable style={styles.lockButton} onPress={lockData}>
              <Text style={styles.lockButtonText}>🔒 Lock My Data</Text>
            </Pressable>
          </>
        )}
      </View>

      <Pressable style={styles.logoutButton} onPress={deleteAuth}>
        <Text style={styles.logoutText}>Clear Storage & Logout</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FB",
  },

  contentContainer: {
    paddingHorizontal: 22,
    paddingTop: 65,
    paddingBottom: 35,
  },

  header: {
    marginBottom: 28,
  },

  logo: {
    fontSize: 27,
    fontWeight: "800",
    color: "#4F46E5",
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 5,
  },

  welcomeCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginBottom: 20,
    elevation: 3,
  },

  welcomeTitle: {
    fontSize: 21,
    fontWeight: "700",
    color: "#1E293B",
  },

  welcomeText: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 5,
    marginBottom: 20,
  },

  userInfo: {
    backgroundColor: "#F8FAFC",
    padding: 15,
    borderRadius: 12,
  },

  label: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 5,
  },

  value: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
  },

  divider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 13,
  },

  securityCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    elevation: 3,
  },

  securityHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  securityTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1E293B",
  },

  securityIcon: {
    fontSize: 23,
  },

  lockedText: {
    fontSize: 14,
    color: "#64748B",
    lineHeight: 21,
    marginBottom: 18,
  },

  unlockButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  unlockButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  unlockedBadge: {
    backgroundColor: "#DCFCE7",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },

  unlockedText: {
    color: "#15803D",
    fontWeight: "700",
    fontSize: 13,
  },

  dataContainer: {
    backgroundColor: "#F8FAFC",
    padding: 15,
    borderRadius: 12,
    marginBottom: 18,
  },

  balance: {
    fontSize: 22,
    fontWeight: "800",
    color: "#16A34A",
  },

  lockButton: {
    backgroundColor: "#DC2626",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  lockButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  logoutButton: {
    marginTop: 22,
    padding: 15,
    alignItems: "center",
  },

  logoutText: {
    color: "#DC2626",
    fontSize: 14,
    fontWeight: "600",
  },
});
