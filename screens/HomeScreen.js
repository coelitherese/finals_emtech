import React from 'react';
import { View, Text, Button, Image, ScrollView, StyleSheet } from 'react-native';

export default function HomeScreen({ route, navigation }) {
  const { userName } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Image
          source={require("../assets/user_icon.png" )}
          style={styles.logo}
        />
        
        <Text style={styles.welcome}>Welcome, {userName}!</Text>

        <Button
          title="Go Back to Login"
          onPress={() => navigation.navigate('Login')}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  container: {
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  welcome: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
