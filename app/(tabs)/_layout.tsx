import { Tabs } from "expo-router";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { StyleSheet } from "react-native";

export default function Layout() {
    return(
        <Tabs screenOptions={{ tabBarActiveTintColor: 'blue', }}>
            <Tabs.Screen
                name="takvim"
                options={{
                title: 'Takvim',
                tabBarIcon: ({ color }) => <FontAwesome size={20} name="calendar" color={color} />,
                }}
            />

            <Tabs.Screen
                name="anaSayfa"
                
                options={{
                    tabBarLabelStyle: styles.layTitle,
                    title: 'AnaSayfa',
                    tabBarIcon: ({ color }) => <FontAwesome size={20} name="home" color={color} />,
                }}
            />
            
            <Tabs.Screen
                name="ayarlar"
                
                options={{
                    tabBarLabelStyle: styles.layTitle,
                    title: 'Ayarlar',
                tabBarIcon: ({ color }) => <FontAwesome size={20} name="gear" color={color} />,
                }
            }
            />
            
        </Tabs>
        )
    }

const styles = StyleSheet.create({
    layTitle: {
        fontSize:12,
    },
})