import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MealCard from '../components/MealCard';
import InputField from '../components/InputField';
import { useAppContext } from '../context/AppContext';

export default function HomeScreen({ navigation }) {
  const { meals } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMeals = meals.filter(meal => 
    meal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    meal.seller.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hungry?</Text>
        <Text style={styles.subGreeting}>Order the best homemade meals.</Text>
      </View>
      
      <View style={styles.searchContainer}>
        <InputField 
          placeholder="Search for meals or sellers..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        contentContainerStyle={styles.list}
        data={filteredMeals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MealCard 
            meal={item} 
            onPress={() => navigation.navigate('MealDetails', { meal: item })}
          />
        )}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.emptyText}>No meals found.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  greeting: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111',
  },
  subGreeting: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  searchContainer: {
    paddingHorizontal: 20,
  },
  list: {
    padding: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 40,
    fontSize: 16,
  },
});
