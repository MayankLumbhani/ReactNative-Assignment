import { Text, View, TextInput, Pressable } from "react-native";
import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function HomeScreen() {
    
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");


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

  useEffect(()=>{
    getData();
  })

  getData();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        paddingLeft: 50,
        paddingTop: 50,
      }}
    >
      <Text>Welcome to Home Screen</Text>
      <Text>Here is your registered details</Text>
      <Text>{name}</Text>
      <Text>{email}</Text>
      <Text></Text>
      <Pressable onPress={deleteAuth}>
        <Text>Clear Storage</Text>
      </Pressable>
    </View>
  );
}
