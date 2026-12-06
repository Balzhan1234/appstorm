import TasksScreen from "../screens/tools/TasksScreen";
import NotesScreen from "../screens/tools/NotesScreen";
import CalculatorScreen from "../screens/tools/CalculatorScreen";
import CalendarScreen from "../screens/tools/CalendarScreen";
import TimerScreen from "../screens/tools/TimerScreen";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, ActivityIndicator } from "react-native";
import { useApp } from "../context/AppContext";

import MainTabs from "./MainTabs";

import SplashScreen from "../screens/auth/SplashScreen";
import WelcomeScreen from "../screens/auth/WelcomeScreen";
import OnboardingScreen from "../screens/auth/OnboardingScreen";
import LoginScreen from "../screens/auth/LoginScreen";
import RegisterScreen from "../screens/auth/RegisterScreen";
import ForgotPasswordScreen from "../screens/auth/ForgotPasswordScreen";
import VerifyCodeScreen from "../screens/auth/VerifyCodeScreen";
import ResetPasswordScreen from "../screens/auth/ResetPasswordScreen";
import PasswordSuccessScreen from "../screens/auth/PasswordSuccessScreen";

import SearchScreen from "../screens/home/SearchScreen";
import NotificationsScreen from "../screens/home/NotificationsScreen";
import WeatherScreen from "../screens/home/WeatherScreen";

import CategoriesScreen from "../screens/explore/CategoriesScreen";
import DetailsScreen from "../screens/explore/DetailsScreen";

import ChatScreen from "../screens/messages/ChatScreen";

import EditProfileScreen from "../screens/profile/EditProfileScreen";
import ActivityScreen from "../screens/profile/ActivityScreen";

import SettingsScreen from "../screens/settings/SettingsScreen";
import SecurityScreen from "../screens/settings/SecurityScreen";
import ChangePasswordScreen from "../screens/settings/ChangePasswordScreen";
import LanguageScreen from "../screens/settings/LanguageScreen";
import AppearanceScreen from "../screens/settings/AppearanceScreen";
import HelpScreen from "../screens/settings/HelpScreen";
import PrivacyScreen from "../screens/settings/PrivacyScreen";
import AboutScreen from "../screens/settings/AboutScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { user, ready, colors } = useApp();

  if (!ready) {
    return (
      <View style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.background
      }}>
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: {
          backgroundColor: colors.background
        }
      }}>
        {!user ? (
          <Stack.Group navigationKey="auth">
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
            <Stack.Screen name="VerifyCode" component={VerifyCodeScreen} />
            <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
            <Stack.Screen name="PasswordSuccess" component={PasswordSuccessScreen} />
          </Stack.Group>
        ) : (
          <Stack.Group navigationKey="app">
            <Stack.Screen name="MainTabs" component={MainTabs} />
<Stack.Screen name="Tasks" component={TasksScreen} />
<Stack.Screen name="Notes" component={NotesScreen} />
<Stack.Screen name="Calculator" component={CalculatorScreen} />
<Stack.Screen name="Calendar" component={CalendarScreen} />
<Stack.Screen name="Timer" component={TimerScreen} />

            <Stack.Screen name="Search" component={SearchScreen} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} />
            <Stack.Screen name="Weather" component={WeatherScreen} />

            <Stack.Screen name="Categories" component={CategoriesScreen} />
            <Stack.Screen name="Details" component={DetailsScreen} />

            <Stack.Screen name="Chat" component={ChatScreen} />

            <Stack.Screen name="EditProfile" component={EditProfileScreen} />
            <Stack.Screen name="Activity" component={ActivityScreen} />

            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="Security" component={SecurityScreen} />
            <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
            <Stack.Screen name="Language" component={LanguageScreen} />
            <Stack.Screen name="Appearance" component={AppearanceScreen} />
            <Stack.Screen name="Help" component={HelpScreen} />
            <Stack.Screen name="Privacy" component={PrivacyScreen} />
            <Stack.Screen name="About" component={AboutScreen} />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

