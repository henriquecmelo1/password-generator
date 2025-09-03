import React, { useState } from 'react';
import { TextInput } from 'react-native';

import { styles } from './InputText.styles';

interface InputTextProps {
  value: string;
  secureTextEntry?: boolean;
  onChangeText: (text: string) => void;
}


export function InputText(props: InputTextProps) {
  return (
    <>
      <TextInput
        style={styles.input}
        placeholder="Type here..."
        value={props.value}
        secureTextEntry={props.secureTextEntry}
        onChangeText={props.onChangeText}
      />
    </>
  );
}