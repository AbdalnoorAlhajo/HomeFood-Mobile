import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppContext } from '../context/AppContext';
import CustomButton from '../components/CustomButton';
import InputField from '../components/InputField';
import { Ionicons } from '@expo/vector-icons';

export default function SellerDashboardScreen() {
  const { user, logout, meals, addMeal, deleteMeal } = useAppContext();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');

  const sellerMeals = meals.filter(m => m.seller === user.name);

  const handleAddMeal = async () => {
    if (!title || !description || !price || !image) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const newMeal = {
      id: Date.now().toString(),
      title,
      description,
      price: parseFloat(price),
      image,
      seller: user.name,
      rating: 0
    };

    await addMeal(newMeal);
    setTitle('');
    setDescription('');
    setPrice('');
    setImage('');
    Alert.alert('Success', 'Meal added successfully!');
  };

  const renderItem = ({ item }) => (
    <View style={styles.mealItem}>
      <View style={styles.mealInfo}>
        <Text style={styles.mealTitle}>{item.title}</Text>
        <Text style={styles.mealPrice}>${item.price.toFixed(2)}</Text>
      </View>
      <TouchableOpacity onPress={() => deleteMeal(item.id)}>
        <Ionicons name="trash-outline" size={24} color="#FF6347" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.title}>Dashboard</Text>
        <CustomButton title="Logout" onPress={logout} type="secondary" style={styles.logoutBtn} />
      </View>

      <FlatList
        data={sellerMeals}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={
          <View style={styles.formContainer}>
            <Text style={styles.sectionTitle}>Add New Meal</Text>
            <InputField label="Title" placeholder="e.g. Handmade Pizza" value={title} onChangeText={setTitle} />
            <InputField label="Description" placeholder="Describe the meal..." value={description} onChangeText={setDescription} multiline />
            <InputField label="Price ($)" placeholder="12.99" value={price} onChangeText={setPrice} keyboardType="numeric" />
            <InputField label="Image URL" placeholder="https://..." value={image} onChangeText={setImage} />
            <CustomButton title="Add Meal" onPress={handleAddMeal} />
            <Text style={[styles.sectionTitle, { marginTop: 20 }]}>My Menu ({sellerMeals.length})</Text>
          </View>
        }
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  logoutBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginVertical: 0,
  },
  list: {
    padding: 20,
  },
  formContainer: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  mealItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 1,
  },
  mealInfo: {
    flex: 1,
  },
  mealTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  mealPrice: {
    fontSize: 14,
    color: '#FF6347',
    marginTop: 4,
  },
});
