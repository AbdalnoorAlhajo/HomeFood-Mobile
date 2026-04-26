import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import CartScreen from '../screens/CartScreen';
import OrdersScreen from '../screens/OrdersScreen';
import SellerDashboardScreen from '../screens/SellerDashboardScreen';
import MealDetailsScreen from '../screens/MealDetailsScreen';
import LoginRegisterScreen from '../screens/LoginRegisterScreen';

import { useAppContext } from '../context/AppContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MainTabs = () => {
  const { user } = useAppContext();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Cart') iconName = focused ? 'cart' : 'cart-outline';
          else if (route.name === 'Orders') iconName = focused ? 'receipt' : 'receipt-outline';
          else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FF6347',
        tabBarInactiveTintColor: 'gray',
        headerShown: true,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      {user && <Tab.Screen name="Orders" component={OrdersScreen} />}
      {!user ? (
        <Tab.Screen name="Profile" component={LoginRegisterScreen} options={{ title: 'Login' }} />
      ) : (
        <Tab.Screen name="Profile" component={SellerDashboardScreen} options={{ title: user.isSeller ? 'Dashboard' : 'Profile' }} />
      )}
    </Tab.Navigator>
  );
};

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen 
          name="MealDetails" 
          component={MealDetailsScreen} 
          options={{ headerShown: true, title: 'Meal Details' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
