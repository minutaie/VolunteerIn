// screens/VolunteerHomeScreen.js
import React from 'react';
import { View, Text, FlatList, TextInput, Button } from 'react-native';

const VolunteerHomeScreen = () => {
  const events = [
    { id: 1, name: 'Beach Cleanup', date: '2023-06-15', time: '10:00 AM', organization: 'Ocean Conservancy' },
    { id: 2, name: 'Food Drive', date: '2023-06-20', time: '2:00 PM', organization: 'Feeding America' },
    // Add more events here
  ];

  const [searchText, setSearchText] = useState('');

  const handleSignUp = (event) => {
    // Implement sign-up logic for the event
    // Send volunteer's contact information to the organization
  };

  const renderEventItem = ({ item }) => (
    <View>
      <Text>{item.name}</Text>
      <Text>{item.date} - {item.time}</Text>
      <Text>Organization: {item.organization}</Text>
      <Button title="Sign Up" onPress={() => handleSignUp(item)} />
    </View>
  );

  const filteredEvents = events.filter((event) =>
    event.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View>
      <Text>Volunteer Home</Text>
      <TextInput
        placeholder="Search Events"
        value={searchText}
        onChangeText={setSearchText}
      />
      <FlatList
        data={filteredEvents}
        renderItem={renderEventItem}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
};

export default VolunteerHomeScreen;