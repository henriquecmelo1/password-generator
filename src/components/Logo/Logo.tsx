 import React from 'react';
 import { Image, Text, View } from 'react-native';
 import cadeado from '../../../assets/cadeado.png';
 
 import styles  from './Logo.styles';
 
 export function Logo() {
   return (
     <View style={styles.container}>
        <Text style={styles.title}>Password Generator</Text>
        <Image source={cadeado} style={styles.image} />
     </View>
   );
 }