import React, { useState} from 'react';
import { View, Text, Button, StyleSheet} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ navigation}) {
    const handleLogout = async() => {
        await AsyncStorage.removeItem('token');
        navigation.replace('Login');
    };

    return (
        <View style={styles.containers}>
            <Text style={styles.title}> Welcome home</Text>
            <Text> You are now logged in</Text>
            <Button title="Log Out" onPress={handleLogout} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {flex: 1, justifyContent: 'center', alignItems: 'center'},
    title: { fontSize: 24, marginBottom: 20},
});
