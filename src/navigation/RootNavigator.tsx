import React, { useEffect } from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store';
import { loadUser } from '../store/slices/authSlice';
import { loadFavourites } from '../store/slices/favouriteSlice';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Auth Screens
import { LoginScreen } from '../screens/Auth/LoginScreen';
import { RegisterScreen } from '../screens/Auth/RegisterScreen';

// Main Screens
import { HomeScreen } from '../screens/Home/HomeScreen';
import { DetailsScreen } from '../screens/Home/DetailsScreen';
import { TeamDetailsScreen } from '../screens/Home/TeamDetailsScreen';
import { FavouritesScreen } from '../screens/Favourites/FavouritesScreen';
import { ProfileScreen } from '../screens/Profile/ProfileScreen';

import { useTheme } from '../context/ThemeContext';
import { Loading } from '../components';

const AuthStack = createNativeStackNavigator();
const HomeStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const HomeStackNavigator = () => {
    return (
        <HomeStack.Navigator>
            <HomeStack.Screen
                name="HomeList"
                component={HomeScreen}
                options={{ headerShown: false }}
            />
            <HomeStack.Screen
                name="Details"
                component={DetailsScreen}
                options={{ headerShown: false }}
            />
            <HomeStack.Screen
                name="TeamDetails"
                component={TeamDetailsScreen}
                options={{ headerShown: false }}
            />
        </HomeStack.Navigator>
    );
};

const MainTabs = () => {
    const { theme } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.textLight,
                tabBarStyle: {
                    backgroundColor: theme.colors.card,
                    borderTopWidth: 0,
                    paddingBottom: 8,
                    paddingTop: 8,
                    height: 68,
                    elevation: 0,
                    shadowOpacity: 0,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                    marginTop: 4,
                },
                tabBarIcon: ({ focused, color }) => {
                    let iconName = 'home';

                    if (route.name === 'HomeStack') {
                        iconName = 'home';
                    } else if (route.name === 'Favourites') {
                        iconName = 'heart';
                    } else if (route.name === 'Profile') {
                        iconName = 'account';
                    }

                    return (
                        <View style={{ alignItems: 'center' }}>
                            {focused && (
                                <View
                                    style={{
                                        position: 'absolute',
                                        top: -8,
                                        width: 40,
                                        height: 3,
                                        backgroundColor: theme.colors.primary,
                                        borderRadius: 2,
                                    }}
                                />
                            )}
                            <Icon name={iconName} size={24} color={color} />
                        </View>
                    );
                },
                headerShown: false,
            })}
        >
            <Tab.Screen
                name="HomeStack"
                component={HomeStackNavigator}
                options={{
                    tabBarLabel: 'Home',
                }}
            />
            <Tab.Screen
                name="Favourites"
                component={FavouritesScreen}
                options={{
                    tabBarLabel: 'Favourites',
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarLabel: 'Profile',
                }}
            />
        </Tab.Navigator>
    );
};

const AuthNavigator = () => {
    return (
        <AuthStack.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <AuthStack.Screen name="Login" component={LoginScreen} />
            <AuthStack.Screen name="Register" component={RegisterScreen} />
        </AuthStack.Navigator>
    );
};

export const RootNavigator: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { isAuthenticated } = useSelector((state: RootState) => state.auth);
    const [isLoading, setIsLoading] = React.useState(true);

    useEffect(() => {
        const initializeApp = async () => {
            await dispatch(loadUser());
            await dispatch(loadFavourites());
            setIsLoading(false);
        };

        initializeApp();
    }, [dispatch]);

    if (isLoading) {
        return <Loading />;
    }

    return (
        <NavigationContainer>
            {isAuthenticated ? <MainTabs /> : <AuthNavigator />}
        </NavigationContainer>
    );
};
