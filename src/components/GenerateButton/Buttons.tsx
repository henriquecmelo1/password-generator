import React, {useState} from 'react';
import { View, Button, Text, Pressable } from 'react-native';
import * as Clipboard from 'expo-clipboard';

import { InputText } from '../InputText/InputText';
import generatePassword from '../../services/passwordService';

import { styles } from './Buttons.styles.';

export function Buttons() {
    const [inputValue, setInputValue] = useState('');
    const [isPasswordVisible, setIsPasswordVisible] = useState(true);

    function handleGeneratePassword() {
        setInputValue(generatePassword());
    }

    function handleCopyPassword() {
        Clipboard.setStringAsync(inputValue);
    }

    function togglePasswordVisibility() {
        setIsPasswordVisible(prev => !prev);
    }

    return (
        <View >
            <View>
                <InputText value={inputValue} secureTextEntry={!isPasswordVisible} onChangeText={setInputValue} />
            </View>

            <Pressable onPress={() => { handleGeneratePassword() }} style={styles.button}>
                <Text style={styles.text}>🔁 Generate</Text>
            </Pressable>

            <Pressable onPress={() => { handleCopyPassword() }} style={styles.button}>
                <Text style={styles.text}>📄 Copy</Text>
            </Pressable>


            <Pressable onPress={() => { togglePasswordVisibility() }} style={styles.button}>
                <Text style={styles.text}>🔤*️⃣</Text>
            </Pressable>

        </View>
    );
}