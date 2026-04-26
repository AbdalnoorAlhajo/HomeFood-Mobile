import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { dummyMeals } from '../data/dummyData';

export const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [meals, setMeals] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  // Load data on startup
  useEffect(() => {
    const loadAppData = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        const storedMeals = await AsyncStorage.getItem('meals');
        const storedOrders = await AsyncStorage.getItem('orders');
        const storedCart = await AsyncStorage.getItem('cart');

        if (storedUser) setUser(JSON.parse(storedUser));
        if (storedCart) setCart(JSON.parse(storedCart));
        if (storedOrders) setOrders(JSON.parse(storedOrders));

        if (storedMeals) {
          setMeals(JSON.parse(storedMeals));
        } else {
          setMeals(dummyMeals);
          await AsyncStorage.setItem('meals', JSON.stringify(dummyMeals));
        }
      } catch (error) {
        console.error('Error loading data from AsyncStorage', error);
      }
    };

    loadAppData();
  }, []);

  // Sync state to AsyncStorage handlers
  const login = async (userData) => {
    setUser(userData);
    await AsyncStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('user');
    setCart([]);
    await AsyncStorage.removeItem('cart');
  };

  const addToCart = async (meal) => {
    const newCart = [...cart, meal];
    setCart(newCart);
    await AsyncStorage.setItem('cart', JSON.stringify(newCart));
  };

  const removeFromCart = async (id) => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);
    await AsyncStorage.setItem('cart', JSON.stringify(newCart));
  };

  const clearCart = async () => {
    setCart([]);
    await AsyncStorage.removeItem('cart');
  };

  const placeOrder = async () => {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const newOrder = {
      id: Date.now().toString(),
      items: cart,
      total,
      date: new Date().toISOString(),
      status: 'Pending',
    };
    
    const newOrders = [newOrder, ...orders];
    setOrders(newOrders);
    await AsyncStorage.setItem('orders', JSON.stringify(newOrders));
    await clearCart();
  };

  const addMeal = async (newMeal) => {
    const newMealsList = [newMeal, ...meals];
    setMeals(newMealsList);
    await AsyncStorage.setItem('meals', JSON.stringify(newMealsList));
  };

  const deleteMeal = async (mealId) => {
    const newMealsList = meals.filter(m => m.id !== mealId);
    setMeals(newMealsList);
    await AsyncStorage.setItem('meals', JSON.stringify(newMealsList));
  };

  return (
    <AppContext.Provider
      value={{
        user, login, logout,
        meals, addMeal, deleteMeal,
        cart, addToCart, removeFromCart, clearCart,
        orders, placeOrder
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
