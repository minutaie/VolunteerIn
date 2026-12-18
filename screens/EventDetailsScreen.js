// screens/EventDetailsScreen.js
import React from 'react';
import { View, Text, Button } from 'react-native';

const EventDetailsScreen = ({ navigation, route }) => {
  const { event } = route.params;

  const handleDeleteEvent = () => {
    // Implement event deletion logic here
    navigation.goBack();
  };

  const handleViewVolunteers = () => {
    // Implement logic to view volunteers signed up for the event
  };

  return (
    <View>
      <Text>{event.name}</Text>
      <Text>{event.date} - {event.time}</Text>
      <Button title="Delete Event" onPress={handleDeleteEvent} />
      <Button title="View Volunteers" onPress={handleViewVolunteers} />
    </View>
  );
};

export default EventDetailsScreen;