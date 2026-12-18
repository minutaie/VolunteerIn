// Screen One
// Loading screen. 
// Displays app logo & name for a few seconds before transitioning to landing page.
import { Text, SafeAreaView, StyleSheet } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import AssetExample from './components/AssetExample';

export default function Welcome() {
  return (
    <SafeAreaView style={styles.container}>
    <AssetExample />
      <Text style={styles.paragraph}>
       Volunteer<i>IN</i>
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ccdfbd',
    padding: 0,
  },
  paragraph: {
    margin: 0,
    fontFamily: 'Tahoma',
    fontSize: 50,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#4d5d53',
  },
});