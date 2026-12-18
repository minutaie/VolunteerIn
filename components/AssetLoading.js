import { Text, View, StyleSheet, Image } from 'react-native';

export default function AssetExample() {
  return (
    <View style={styles.container}>
    <Image style={styles.logo} source={require('../assets/LogoPng.png')} />
      <Text style={styles.paragraph}>
        <i> *Insert slogan here* </i>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
    backgroundColor: '#ccdfbd',
    shadowOffset: 0,

  },
  paragraph: {
    margin: 0,
    marginTop: 0,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#6d7361'
  },
  logo: {
    height: 250,
    width: 150,
  }
});
