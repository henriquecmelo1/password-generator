import React from 'react'
import { View } from 'react-native'
import styles from './Home.styles'
import { Logo } from '../../components/Logo/Logo'
import { Buttons } from '../../components/GenerateButton/Buttons'

export function Home() {
  return (
    <View style={styles.container}>

      <View style={styles.logoContainer}>
        <Logo />
      </View>

      <Buttons />
    </View>
  )
}
