// screens/LandingScreen.js
import React from 'react';
import { View, Text, Button } from 'react-native';

const LandingScreen = ({ navigation }) => {
  return (
    <View>
      <Text>Welcome to the Volunteer App</Text>
      <Button
        title="Volunteer Sign In"
        onPress={() => navigation.navigate('SignIn', { userType: 'volunteer' })}
      />
      <Button
        title="Organization Sign In"
        onPress={() => navigation.navigate('SignIn', { userType: 'organization' })}
      />
    </View>
  );
};

export default LandingScreen;