import { InteractionManager, StyleSheet, View } from "react-native";
import { Avatar, Button, Card, IconButton, Text } from "react-native-paper";
import { styles } from "./style";

interface props {
    baslik: string,
    aciklama: string,
    icon: string,
    buttonRenk: string,
    tarih: string,
    tip : "Online" | "Yüz Yüze"
    func: () => void
}

export default function AnasayfaCard(prop: props) {
    return (
    <Card style={styles.card} onPress={prop.func}>
      <Card.Title
        title={prop.baslik}
        subtitle={prop.aciklama}
        left={(props) => (
          <Avatar.Icon
            {...props}
            icon={prop.icon}
            color="white"
            style={{ backgroundColor: prop.buttonRenk }}
          />
        )}
        right={() => <IconButton icon="chevron-right" />}
      />

      {/* Açıklamanın altına ek veriler */}
      <Card.Content>
        <Text style={{ fontSize: 14, marginBottom: 4 }}>
          Eğitim Tarihi: {prop.tarih}
        </Text>
        <Text style={{ fontSize: 14, marginBottom: 4 }}>
          Eğitim Tipi: {prop.tip}
        </Text>
      </Card.Content>
    </Card>
    )
}
