import * as React from "react";
import { View, StyleSheet, FlatList, Linking } from "react-native";
import TakvimCard from "../../components/AnaSayfaCardComponent/AnaSayfaCard";
import AnasayfaCard from "../../components/AnaSayfaCardComponent/AnaSayfaCard";
import data from "../../data/takvimDers.json";

export default function Takvim() {
  return (
    <View style={styles.container}>
    <FlatList
          data={data} 
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <AnasayfaCard
              baslik={item.baslik}
              aciklama={item.aciklama}
              icon={item.icon}
              buttonRenk={item.buttonRenk}
              tarih={item.tarih}
              tip={item.tip}
              func={() => Linking.openURL(`tel:${item.telefon}`)}
            />
          )}
        />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f2f2f2",
  },
});
