// screens/SignUpScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

const SignUpScreen = ({ navigation, route }) => {
  const [userType, setUserType] = useState(route.params.userType);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [location, setLocation] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [organizationName, setOrganizationName] = useState('');

  const handleSignUp = () => {
    // Implement sign-up logic here
    if (userType === 'volunteer') {
      // Create volunteer account
      navigation.navigate('SignIn', { userType: 'volunteer' });
    } else {
      // Create organization account
      navigation.navigate('SignIn', { userType: 'organization' });
    }
  };

  return (
    <View>
      <Text>Sign Up as {userType}</Text>
      {userType === 'volunteer' ? (
        <>
          <TextInput
            placeholder="First Name"
            value={name}
            onChangeText={setName}
          />
          <TextInput
            placeholder="Last Name"
            value={name}
            onChangeText={setName}
          />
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
          <TextInput
            placeholder="Age"
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
          />
          <TextInput
            placeholder="Gender"
            value={gender}
            onChangeText={setGender}
          />
          <TextInput
            placeholder="Location"
            value={location}
            onChangeText={setLocation}
          />
        </>
      ) : (
        <>
          <TextInput
            placeholder="Organization Name"
            value={organizationName}
            onChangeText={setOrganizationName}
          />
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
          <TextInput
            placeholder="Location"
            value={location}
            onChangeText={setLocation}
          />
        </>
      )}
      <Button title="Sign Up" onPress={handleSignUp} />
    </View>
  );
};

export default SignUpScreen;