import React, { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "../context/AppContext";

import HomeScreen from "../screens/home/HomeScreen";
import ExploreScreen from "../screens/explore/ExploreScreen";
import FavoritesScreen from "../screens/explore/FavoritesScreen";
import MessagesScreen from "../screens/messages/MessagesScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";

const Tab = createBottomTabNavigator();

const icons: Record<string, string> = {
  Home: "home-outline",
  Explore: "compass-outline",
  Favorites: "heart-outline",
  Messages: "chatbubble-outline",
  Profile: "person-outline"
};

const labels: Record<string, string> = {
  Home: "Басты бет",
  Explore: "Шолу",
  Favorites: "Таңдаулы",
  Messages: "Чат",
  Profile: "Профиль"
};

function TabIcon({ name, focused, color }: any) {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: focused ? 1.12 : 1,
      useNativeDriver: false,
      friction: 5
    }).start();
  }, [focused, scale]);

  return (
    <Animated.View style={{
      transform: [{ scale }]
    }}>
      <View style={{
        backgroundColor: focused ? "#7C3AED" : "transparent",
        width: 43,
        height: 35,
        borderRadius: 13,
        alignItems: "center",
        justifyContent: "center"
      }}>
        <Ionicons
          name={name as any}
          size={22}
          color={focused ? "white" : color}
        />
      </View>
    </Animated.View>
  );
}

export default function MainTabs() {
  const { colors } = useApp();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          paddingTop: 9,
          paddingBottom: 8,
          height: 76,
          elevation: 12
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "800"
        },
        tabBarLabel: labels[route.name],
        tabBarIcon: ({ focused, color }) => (
          <TabIcon
            name={icons[route.name]}
            focused={focused}
            color={color}
          />
        )
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Messages" component={MessagesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

