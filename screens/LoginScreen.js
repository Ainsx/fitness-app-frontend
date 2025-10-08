import React, { useState } from 'react';
import { API_BASE_URL } from '@env';
import{
    View,
    Text,
    TextInput,
    Button,
    Alert,
    StyleSheet,
    SafeAreaView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen ({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json'},
                body: JSON.stringify({email, password})
            });
        const data = await response.json();
        
        if(response.ok) {
            await AsyncStorage.setItem('token', data.token);
            navigation.replace('Home');
        } else {
            Alert.alert('Login Failed', data.message || 'Invalid credentials');
        }
    } catch (error) {
        Alert.alert('Error', 'Could not connect to server');
        }
    };

    return(
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>NotTodayFit</Text>
            <TextInput
            style={styles.input}
            placeholder="Email"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            />
        <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
        />
        <Button title="Login" onPress={handleLogin}/>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex:1, justifyContent: 'center', padding: 20},
    title: { fontSize: 28, marginBottom: 24, textAlign: 'center', fontWeight: 'bold'},
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 12, marginBottom: 12},
});