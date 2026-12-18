// screens/SignInScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

const SignInScreen = ({ navigation, route }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const userType = route.params.userType;

  const handleSignIn = () => {
    // Implement sign-in logic here
    if (userType === 'volunteer') {
      navigation.navigate('VolunteerHome');
    } else {
      navigation.navigate('OrganizationHome');
    }
  };

  return (
    <View>
      <Text>{userType} Sign In</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Sign In" onPress={handleSignIn} />
      <Button
        title="Create Account"
        onPress={() => navigation.navigate('SignUp', { userType })}
      />
    </View>
  );
};

export default SignInScreen;