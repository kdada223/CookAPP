import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import AddIngredientScreen from './src/screens/AddIngredientScreen';
import RecipeListScreen from './src/screens/RecipeListScreen';
import RecipeDetailScreen from './src/screens/RecipeDetailScreen';
import PantryScreen from './src/screens/PantryScreen';

const Stack = createNativeStackNavigator();

export default function App() {
	return (
		<>
			<StatusBar style='dark' />
			<NavigationContainer>
				<Stack.Navigator
					screenOptions={{
						headerShown: false,
						animation: 'slide_from_right',
					}}>
					<Stack.Screen name='Home' component={HomeScreen} />
					<Stack.Screen name='AddIngredient' component={AddIngredientScreen} />
					<Stack.Screen name='RecipeList' component={RecipeListScreen} />
					<Stack.Screen name='RecipeDetail' component={RecipeDetailScreen} />
					<Stack.Screen name='Pantry' component={PantryScreen} />
				</Stack.Navigator>
			</NavigationContainer>
		</>
	);
}
