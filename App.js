import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';

// Ekran bileşenlerinin içe aktarılması
import ListeEkrani from './src/screens/ListeEkrani';
import DetayEkrani from './src/screens/DetayEkrani';
import KaydedilenlerEkrani from './src/screens/KaydedilenlerEkrani';

// Stack ve Tab navigator nesnelerini oluşturuyoruz
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Alt sekmeler (Bottom Tab Navigator)
function Sekmeler() {
  return (
    <Tab.Navigator>
      {/* Deprem listesi sekmesi */}
      <Tab.Screen
        name="Liste"
        component={ListeEkrani}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" size={size} color={color} />
          ),
        }}
      />
      {/* Kaydedilenler sekmesi */}
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerEkrani}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bookmark" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Ana uygulama bileşeni ve Native Stack navigasyonu
export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator>
        {/* Alt sekmeleri barındıran ana ekran (Stack başlığı gizli) */}
        <Stack.Screen
          name="Sekmeler"
          component={Sekmeler}
          options={{ headerShown: false }}
        />
        {/* Deprem detay ekranı (Sekmelerin üstünde açılacak, başlıkta kaydın adı) */}
        <Stack.Screen
          name="Detay"
          component={DetayEkrani}
          options={({ route }) => ({ title: route.params.deprem.title })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
