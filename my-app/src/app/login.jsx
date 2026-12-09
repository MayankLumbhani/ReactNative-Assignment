
import { Text, View, TextInput, Pressable, StyleSheet } from "react-native"
import { useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";


export default function LoginScreen() {

    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [conPassword, setConPassword] = useState();

    const handleLogin = async (email, password) => {

        const storedEmail = await AsyncStorage.getItem('email');
        const storedPassword = await AsyncStorage.getItem('password');

        if(storedEmail != email || storedPassword != password){
            console.log("Email or Password in incorrect");
            return;
        }

        console.log("loginn successfully");
        router.replace('/');

    }

    const navigateRegister = () => {

        router.replace('/register');

    }


    return (
        <View style={styles.container}>

            <Text style={styles.heading}>Login Screen</Text>

            <View style={styles.form}>

                <Text style={styles.label}>Email</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your email"
                    placeholderTextColor="#999"
                    value={email}
                    onChangeText={setEmail}
                />

                <Text style={styles.label}>Password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your password"
                    placeholderTextColor="#999"
                    value={password}
                    onChangeText={setPassword}
                />

                <Pressable style={styles.button} onPress={() => handleLogin(email, password)}>
                    <Text style={styles.buttonText}>Login</Text>
                </Pressable>

                <Text>Are you a new user ?</Text>
                <Pressable onPress={navigateRegister}><Text>Register</Text></Pressable>

            </View>

        </View>
    )

}


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F5F6FA",
        justifyContent: "center",
        paddingHorizontal: 25,
    },

    heading: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#1A1A2E",
        textAlign: "center",
        marginBottom: 35,
    },

    form: {
        backgroundColor: "#FFFFFF",
        padding: 25,
        borderRadius: 18,
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },

    label: {
        fontSize: 15,
        fontWeight: "600",
        color: "#333333",
        marginBottom: 8,
    },

    input: {
        height: 52,
        borderWidth: 1,
        borderColor: "#DDDEE5",
        borderRadius: 10,
        paddingHorizontal: 15,
        fontSize: 15,
        color: "#222222",
        backgroundColor: "#FAFAFC",
        marginBottom: 22,
    },

    button: {
        backgroundColor: "#4F46E5",
        height: 52,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 8,
    },

    buttonText: {
        color: "#FFFFFF",
        fontSize: 17,
        fontWeight: "bold",
    },

});
