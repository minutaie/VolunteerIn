// screens/OrganizationHomeScreen.js
import React, { useState } from 'react';
import { View, Text, FlatList, Button } from 'react-native';

const OrganizationHomeScreen = ({ navigation }) => {
  const [events, setEvents] = useState([
    { id: 1, name: 'Beach Cleanup', date: '2023-06-15', time: '10:00 AM' },
    { id: 2, name: 'Food Drive', date: '2023-06-20', time: '2:00 PM' },
    // Add more events here
  ]);

  const handleCreateEvent = () => {
    navigation.navigate('CreateEvent');
  };

  const handleViewEventDetails = (event) => {
    navigation.navigate('EventDetails', { event });
  };

  const renderEventItem = ({ item }) => (
    <View>
      <Text>{item.name}</Text>
      <Text>{item.date} - {item.time}</Text>
      <Button title="View More" onPress={() => handleViewEventDetails(item)} />
    </View>
  );

  return (
    <View>
      <Text>Organization Home</Text>
      <Button title="Create New Volunteer Opportunity" onPress={handleCreateEvent} />
      <FlatList
        data={events}
        renderItem={renderEventItem}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
};

export default OrganizationHomeScreen;