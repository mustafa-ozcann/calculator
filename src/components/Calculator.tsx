import { StyleSheet, Text, View } from 'react-native'
import React, { useMemo, useState } from 'react'
import { useThemedColors } from '../store/theme'
import Button from './Button'

type Operator = '+' | '-' | '×' | '÷' | null

export default function Calculator() {
  const colors = useThemedColors()
  const [displayValue, setDisplayValue] = useState<string>('0')
  const [pendingValue, setPendingValue] = useState<number | null>(null)
  const [operator, setOperator] = useState<Operator>(null)
  const [isEnteringNewNumber, setIsEnteringNewNumber] = useState<boolean>(true)

  const formattedDisplay = useMemo(() => {
    // Prevent overly long numbers; keep up to 12 chars
    const value = displayValue
    if (value.length <= 12) return value
    // Fallback to exponential if too long
    const num = Number(value)
    if (Number.isFinite(num)) return num.toExponential(6)
    return value.slice(0, 12)
  }, [displayValue])

  function handleClear() {
    setDisplayValue('0')
    setPendingValue(null)
    setOperator(null)
    setIsEnteringNewNumber(true)
  }

  function handleDelete() {
    if (isEnteringNewNumber) return
    if (displayValue.length <= 1 || (displayValue.length === 2 && displayValue.startsWith('-'))) {
      setDisplayValue('0')
      setIsEnteringNewNumber(true)
      return
    }
    setDisplayValue(prev => prev.slice(0, -1))
  }
  function handlePercent() {
    const num = Number(displayValue)
    if (!Number.isFinite(num)) return
    setDisplayValue(String(num / 100))
    setIsEnteringNewNumber(true)
  }

  function inputDigit(digit: string) {
    if (isEnteringNewNumber) {
      // Clear the display and show only the new digit
      setDisplayValue(digit === '.' ? '0.' : digit)
      setIsEnteringNewNumber(false)
      return
    }
    if (digit === '.' && displayValue.includes('.')) return
    setDisplayValue(prev => (prev === '0' && digit !== '.' ? digit : prev + digit))
  }

  function chooseOperator(nextOperator: Operator) {
    const current = Number(displayValue)
    if (pendingValue === null) {
      setPendingValue(current)
      // Show the operator in display after the number
      setDisplayValue(displayValue + ' ' + nextOperator)
    } else if (operator) {
      const result = compute(pendingValue, current, operator)
      setPendingValue(result)
      setDisplayValue(String(result) + ' ' + nextOperator)
    }
    setOperator(nextOperator)
    setIsEnteringNewNumber(true)
  }

  function compute(a: number, b: number, op: Exclude<Operator, null>): number {
    switch (op) {
      case '+':
        return a + b
      case '-':
        return a - b
      case '×':
        return a * b
      case '÷':
        return b === 0 ? NaN : a / b
    }
  }

  function handleEquals() {
    if (operator === null || pendingValue === null) return
    const current = Number(displayValue)
    const result = compute(pendingValue, current, operator)
    // Show only the result, clean display
    setDisplayValue(Number.isFinite(result) ? String(result) : 'Error')
    setPendingValue(null)
    setOperator(null)
    setIsEnteringNewNumber(true)
  }

  return (
    <View style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Calculator</Text>
      <View
        style={[
          styles.display,
          {
            backgroundColor: colors.surface,
            borderColor: colors.surfaceAlt,
            shadowColor: colors.surfaceAlt,
          },
        ]}
      >
        <Text
          style={[
            styles.displayText,
            {
              color: colors.textPrimary,
            },
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {formattedDisplay}
        </Text>
      </View>
      <View
        style={[
          styles.keypad,
          {
            backgroundColor: colors.keypadBg,
            borderColor: colors.surfaceAlt,
            shadowColor: colors.surfaceAlt,
          },
        ]}
      >
        <View style={styles.row}>
          <Button title="C" type="top" onPress={handleClear} />
          <Button title="⌫" type="top" onPress={handleDelete} />
          <Button title="%" type="top" onPress={handlePercent} />
          <Button title="÷" type="right" onPress={() => chooseOperator('÷')} />
        </View>
        <View style={styles.row}>
          <Button title="7" type="number" onPress={() => inputDigit('7')} />
          <Button title="8" type="number" onPress={() => inputDigit('8')} />
          <Button title="9" type="number" onPress={() => inputDigit('9')} />
          <Button title="×" type="right" onPress={() => chooseOperator('×')} />
        </View>
        <View style={styles.row}>
          <Button title="4" type="number" onPress={() => inputDigit('4')} />
          <Button title="5" type="number" onPress={() => inputDigit('5')} />
          <Button title="6" type="number" onPress={() => inputDigit('6')} />
          <Button title="-" type="right" onPress={() => chooseOperator('-')} />
        </View>
        <View style={styles.row}>
          <Button title="1" type="number" onPress={() => inputDigit('1')} />
          <Button title="2" type="number" onPress={() => inputDigit('2')} />
          <Button title="3" type="number" onPress={() => inputDigit('3')} />
          <Button title="+" type="right" onPress={() => chooseOperator('+')} />
        </View>
        <View style={styles.row}>
          <Button title="0" type="number" wide onPress={() => inputDigit('0')} />
          <Button title="." type="number" onPress={() => inputDigit('.')} />
          <Button title="=" type="right" onPress={handleEquals} />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: 8,
    paddingBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 12,
    letterSpacing: 0.4,
  },
  display: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 24,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    borderRadius: 18,
    marginHorizontal: 6,
    marginBottom: 14,
    borderWidth: 1,
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  keypad: {
    flex: 2,
    paddingHorizontal: 12,
    paddingVertical: 16,
    borderRadius: 20,
    borderWidth: 1,
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  displayText: {
    fontSize: 48,
    fontWeight: '700',
    textAlign: 'right',
    letterSpacing: 1,
  },
})