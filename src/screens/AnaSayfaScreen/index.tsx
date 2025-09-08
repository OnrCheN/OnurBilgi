import * as React from "react";
import { ScrollView, View } from "react-native";
import { styles } from "./styles";
import { Avatar, Button, Card, Text } from "react-native-paper";
import { ExpoRouter, router, useRouter } from "expo-router";

export default function AnaSayfa() {
  const LeftContent = (props: any) => <Avatar.Icon {...props} icon="account" />;
  return (
    <ScrollView style={styles.container}>

      <Card style={{ margin: 10, borderRadius: 10 }}>
        <Card.Content>
          <Text variant="titleLarge" style={{ fontWeight: 'bold', color: '#c0392b' }}>
            Backend Geliştirici Eğitimi
          </Text>
          <Text variant="bodyMedium" style={{ fontSize: 16, marginTop: 4, color: '#7f8c8d' }}>
            C# ve .NET ile backend dünyasına giriş yapın.
          </Text>
        </Card.Content>
        <Card.Cover source={{ uri: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg' }} />
        <Card.Actions>
          <Button onPress={() => router.replace('/takvim')}>Kaydol</Button>
        </Card.Actions>
      </Card>

      <Card style={{ margin: 10, borderRadius: 10 }}>
        <Card.Content>
          <Text variant="titleLarge" style={{ fontWeight: 'bold', color: '#2980b9' }}>
            Web Tasarım Atölyesi
          </Text>
          <Text variant="bodyMedium" style={{ fontSize: 16, marginTop: 4, color: '#34495e' }}>
            HTML, CSS ve JS ile modern web tasarımı öğrenin.
          </Text>
        </Card.Content>
        <Card.Cover source={{ uri: 'https://images.pexels.com/photos/1181315/pexels-photo-1181315.jpeg' }} />
        <Card.Actions>
          <Button onPress={() => router.replace('/takvim')}>Kaydol</Button>
        </Card.Actions>
      </Card>

    </ScrollView>
  );
}
