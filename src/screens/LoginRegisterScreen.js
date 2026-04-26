import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';
import InputField from '../components/InputField';
import { useAppContext } from '../context/AppContext';

export default function LoginRegisterScreen() {
  const { login } = useAppContext();
  const [isLogin, setIsLogin] = useState(true);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSeller, setIsSeller] = useState(false);

  const handleSubmit = () => {
    if (!email || !password || (!isLogin && !name)) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // Simulate authentication
    const user = {
      id: Date.now().toString(),
      name: isLogin ? 'User' : name,
      email,
      isSeller
    };
    
    login(user);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.header}>{isLogin ? 'Welcome Back!' : 'Create Account'}</Text>
        
        {!isLogin && (
          <InputField
            label="Name"
            placeholder="John Doe"
            value={name}
            onChangeText={setName}
          />
        )}
        
        <InputField
          label="Email"
          placeholder="email@example.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        
        <InputField
          label="Password"
          placeholder="********"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {!isLogin && (
          <TouchableOpacity 
            style={styles.checkboxContainer} 
            onPress={() => setIsSeller(!isSeller)}
          >
            <View style={[styles.checkbox, isSeller && styles.checkboxActive]} />
            <Text style={styles.checkboxLabel}>I want to sell homemade food</Text>
          </TouchableOpacity>
        )}

        <CustomButton
          title={isLogin ? 'Log In' : 'Sign Up'}
          onPress={handleSubmit}
        />

        <View style={styles.switchContainer}>
          <Text style={styles.switchText}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
          </Text>
          <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
            <Text style={styles.switchAction}>{isLogin ? 'Sign Up' : 'Log In'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  formContainer: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF6347',
    marginBottom: 32,
    textAlign: 'center',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#FF6347',
    borderRadius: 4,
    marginRight: 10,
  },
  checkboxActive: {
    backgroundColor: '#FF6347',
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#333',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  switchText: {
    fontSize: 16,
    color: '#666',
  },
  switchAction: {
    fontSize: 16,
    color: '#FF6347',
    fontWeight: 'bold',
  },
});
