// Main entry point - sets up all the navigation (Tabs + Stack)

import React from 'react';
import { StatusBar, Image, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import RecipeListScreen from './src/screens/RecipeListScreen';
import RecipeDetailScreen from './src/screens/RecipeDetailScreen';
import AddRecipeScreen from './src/screens/AddRecipeScreen';
import CookingTipsScreen from './src/screens/CookingTipsScreen';

// Tab icons loaded from local assets
const recipesIcon = require('./src/assets/recipes.png');
const addIcon = require('./src/assets/add.png');
const tipsIcon = require('./src/assets/tips.png');

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack for the recipes flow (list -> detail)
function RecipesStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#E85D04' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen
        name="RecipeList"
        component={RecipeListScreen}
        options={{ title: 'CookBook' }}
      />
      <Stack.Screen
        name="RecipeDetail"
        component={RecipeDetailScreen}
        options={{ title: 'Detalle' }}
      />
    </Stack.Navigator>
  );
}

// Main tab navigator with 3 tabs
function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#E85D04" />
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#E85D04',
          tabBarInactiveTintColor: '#999999',
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#EEEEEE',
            height: 60,
            paddingBottom: 8,
            paddingTop: 6,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '500',
          },
          headerStyle: { backgroundColor: '#E85D04' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '600' },
        }}
      >
        <Tab.Screen
          name="RecipesTab"
          component={RecipesStack}
          options={{
            title: 'Recetas',
            headerShown: false,
            tabBarLabel: 'Recetas',
            tabBarIcon: () => (
              <Image
                source={recipesIcon}
                style={styles.tabIcon}
              />
            ),
          }}
        />
        <Tab.Screen
          name="AddRecipeTab"
          component={AddRecipeScreen}
          options={{
            title: 'Nueva Receta',
            tabBarLabel: 'Nueva',
            tabBarIcon: () => (
              <Image
                source={addIcon}
                style={styles.tabIcon}
              />
            ),
          }}
        />
        <Tab.Screen
          name="TipsTab"
          component={CookingTipsScreen}
          options={{
            title: 'Tips',
            tabBarLabel: 'Tips',
            tabBarIcon: () => (
              <Image
                source={tipsIcon}
                style={styles.tabIcon}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabIcon: {
    width: 24,
    height: 24,
  },
});

export default App;
