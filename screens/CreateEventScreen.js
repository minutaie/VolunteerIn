// screens/CreateEventScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

const CreateEventScreen = ({ navigation }) => {
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');

  const handleCreateEvent = () => {
    // Implement event creation logic here
    const newEvent = { id: Date.now(), name: eventName, date: eventDate, time: eventTime };
    // Add the new event to the events list
    navigation.goBack();
  };

  return (
    <View>
      <Text>Create New Volunteer Opportunity</Text>
      <TextInput
        placeholder="Event Name"
        value={eventName}
        onChangeText={setEventName}
      />
      <TextInput
        placeholder="Event Date (YYYY-MM-DD)"
        value={eventDate}
        onChangeText={setEventDate}
      />
      <TextInput
        placeholder="Event Time (HH:MM AM/PM)"
        value={eventTime}
        onChangeText={setEventTime}
      />
      <Button title="Publish" onPress={handleCreateEvent} />
    </View>
  );
};

export default CreateEventScreen;s