import React from 'react'
import { View, Text, StyleSheet, Switch } from 'react-native'
import { DrawerContentComponentProps } from '@react-navigation/drawer'
import { useThemeStore } from '../store/theme'
import { useThemedColors } from '../store/theme'

export default function ThemeToggleDrawerContent(_props: DrawerContentComponentProps) {
  const theme = useThemeStore(state => state.theme)
  const toggleTheme = useThemeStore(state => state.toggleTheme)
  const colors = useThemedColors()

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <Text style={[styles.title, { color: colors.textPrimary }]}>Ayarlar</Text>
      <View style={styles.row}> 
        <Text style={[styles.label, { color: colors.textSecondary }]}>Karanlık Mod</Text>
        <Switch
          value={theme === 'dark'}
          onValueChange={toggleTheme}
          trackColor={{ false: colors.surfaceAlt, true: colors.opBtnBg }}
          thumbColor={theme === 'dark' ? colors.surface : colors.surfaceAlt}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    marginTop: 50, // Add top margin for drawer menu
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
  },
})


