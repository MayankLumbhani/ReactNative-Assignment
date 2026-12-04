import { Text, View, TextInput, Pressable } from 'react-native';
import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

export default function HomeScreen(){

  const deleteAuth = async () => {

    await AsyncStorage.clear();
    console.log("Storage cleared");
    router.replace('/login');
  }

  return(
    <View style = {{ flex : 1, justifyContent : "center", alignItems : "center", backgroundColor : "white" }}>
    <Text>Home Screen</Text>
    <Pressable onPress={deleteAuth}>
      <Text>Clear Storage</Text>
    </Pressable>
  </View>
  )

}
