import 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import React from 'react'
import { NavigationContainer, DefaultTheme, DarkTheme, Theme } from '@react-navigation/native'
import { createDrawerNavigator, type DrawerContentComponentProps } from '@react-navigation/drawer'
import ThemeToggleDrawerContent from './src/components/ThemeToggleDrawerContent'
import { useThemeStore } from './src/store/theme'
import Calculator from './src/components/Calculator'
const Drawer = createDrawerNavigator()

function DrawerContent(props: DrawerContentComponentProps) {
  return <ThemeToggleDrawerContent {...props} />
}

export default function App() {
  const themeName = useThemeStore(state => state.theme)
  const navigationTheme: Theme = themeName === 'dark' ? DarkTheme : DefaultTheme
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navigationTheme}>
        <Drawer.Navigator drawerContent={DrawerContent}>
          <Drawer.Screen name="Calculator" 
          component={Calculator} 
          options={{ headerShown: false }} />
        </Drawer.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}