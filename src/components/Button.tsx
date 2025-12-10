import { StyleSheet, Text, TouchableOpacity, ViewStyle, TextStyle } from 'react-native'
import React from 'react'
import { useThemedColors } from '../store/theme'

type ButtonVariant = 'right' | 'number' | 'top'

export default function Button({ title, type, onPress, wide = false }: { title: string, type: ButtonVariant, onPress?: () => void, wide?: boolean }) {
  const colors = useThemedColors()
  const containerStyles: ViewStyle[] = [
    styles.button,
    {
      backgroundColor: type === 'number' ? colors.numberBtnBg : type === 'top' ? colors.topBtnBg : colors.opBtnBg,
      borderColor: colors.surfaceAlt,
    },
    wide ? styles.wide : {},
  ]

  const textStyles: TextStyle[] = [
    styles.buttonText,
    { color: type === 'number' ? colors.numberText : colors.textPrimary },
  ]

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={containerStyles}>
      <Text style={textStyles}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    height: 70,
    minWidth: 70,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    margin: 6,
    borderWidth: 1,
  },
  wide: {
    minWidth: 148,
    alignItems: 'flex-start',
    paddingLeft: 24,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
})