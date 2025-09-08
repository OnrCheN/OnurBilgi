import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { Card } from 'react-native-paper';

export default function AyarlarScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={styles.container}>

      <Card style={styles.card}>
        <View style={styles.option}>
          <Text style={styles.optionText}>🔔 Bildirimler</Text>
          <Switch value={notifications} onValueChange={setNotifications} />
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor:'#f5f5f5',
    padding:20,
  },
  card: {
    borderRadius:12,
    padding:15,
    marginBottom:15,
    elevation:2,
  },
  option: {
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
  },
  optionText: {
    fontSize:18,
    color:'#444',
  }
});
