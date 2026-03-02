import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';

// Screens
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import AlertHistoryScreen from '../screens/AlertHistoryScreen';
import AlertMapScreen from '../screens/AlertMapScreen';
import NearbyHelpScreen from '../screens/NearbyHelpScreen';
import TrustedContactsScreen from '../screens/TrustedContactsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const AlertStack = createNativeStackNavigator();

// Alert History stack (list + map detail)
function AlertHistoryStack() {
    return (
        <AlertStack.Navigator>
            <AlertStack.Screen
                name="AlertList"
                component={AlertHistoryScreen}
                options={{ headerShown: false }}
            />
            <AlertStack.Screen
                name="AlertMap"
                component={AlertMapScreen}
                options={{
                    title: 'Alert Location',
                    headerTintColor: '#D32F2F',
                }}
            />
        </AlertStack.Navigator>
    );
}

// Main bottom tab navigator
function MainTabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: '#D32F2F',
                tabBarInactiveTintColor: '#999',
                tabBarStyle: {
                    backgroundColor: '#fff',
                    borderTopColor: '#F0E0E0',
                    height: 60,
                    paddingBottom: 8,
                    paddingTop: 4,
                },
                tabBarIcon: ({ color, size }) => {
                    let iconName;
                    switch (route.name) {
                        case 'Home':
                            iconName = 'home';
                            break;
                        case 'Alerts':
                            iconName = 'time';
                            break;
                        case 'NearbyHelp':
                            iconName = 'map';
                            break;
                        case 'Contacts':
                            iconName = 'people';
                            break;
                        default:
                            iconName = 'ellipse';
                    }
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen
                name="Alerts"
                component={AlertHistoryStack}
                options={{ title: 'History' }}
            />
            <Tab.Screen
                name="NearbyHelp"
                component={NearbyHelpScreen}
                options={{ title: 'Nearby' }}
            />
            <Tab.Screen
                name="Contacts"
                component={TrustedContactsScreen}
            />
        </Tab.Navigator>
    );
}

export default function AppNavigator() {
    const { user } = useAuth();

    return (
        <NavigationContainer>
            {user ? (
                <Stack.Navigator screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="Main" component={MainTabs} />
                </Stack.Navigator>
            ) : (
                <Stack.Navigator screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Signup" component={SignupScreen} />
                </Stack.Navigator>
            )}
        </NavigationContainer>
    );
}
