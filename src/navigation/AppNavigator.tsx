import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import OTPScreen from '../screens/OTPScreen';
import HomeScreen from '../screens/HomeScreen';
import AllStandardsScreen from '../screens/AllStandardsScreen';
import SubjectsScreen from '../screens/SubjectsScreen';
import YearsScreen from '../screens/YearsScreen';
import PDFListScreen from '../screens/PDFListScreen';
import PDFViewerScreen from '../screens/PDFViewerScreen';
import BookmarksScreen from '../screens/BookmarksScreen';
import BhashaVibhagScreen from '../screens/BhashaVibhagScreen';
import ContentDetailScreen from '../screens/ContentDetailScreen';
import ToolboxScreen from '../screens/ToolboxScreen';
import PeriodicTableScreen from '../screens/PeriodicTableScreen';
import ElementDetailScreen from '../screens/ElementDetailScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="OTP" component={OTPScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="AllStandards" component={AllStandardsScreen} />
      <Stack.Screen name="Subjects" component={SubjectsScreen} />
      <Stack.Screen name="Years" component={YearsScreen} />
      <Stack.Screen name="PDFList" component={PDFListScreen} />
      <Stack.Screen name="PDFViewer" component={PDFViewerScreen} />
      <Stack.Screen name="Bookmarks" component={BookmarksScreen} />
      <Stack.Screen name="BhashaVibhag" component={BhashaVibhagScreen} />
      <Stack.Screen name="ContentDetail" component={ContentDetailScreen} />
      <Stack.Screen name="Toolbox" component={ToolboxScreen} />
      <Stack.Screen name="PeriodicTable" component={PeriodicTableScreen} />
      <Stack.Screen name="ElementDetail" component={ElementDetailScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
