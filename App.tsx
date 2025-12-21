import type { User } from './types';

import { useEffect, useReducer, useMemo } from 'react';
import { Alert, Image } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import AuthContext from './context/AuthContext';

import SplashScreen from './screens/splash';
import Onboarding from './screens/onboarding';
import Home from './screens/home';
import Profile from './screens/profile';

import Header from './components/Header';

type State = {
    isLoading: boolean;
    isOnboardingCompleted: boolean;
    user: User | null;
};

type Action =
    | { type: 'onboard'; isOnboardingCompleted: boolean; user: User | null }
    | { type: 'update_user'; user: User };

const Stack = createNativeStackNavigator();

function LogoTitle() {
    return (
        <Image
            style={{ width: 200, height: 50 }}
            resizeMode="contain"
            source={require('./assets/img/logo.png')}
        />
    );
}

function AppContent() {
    const [state, dispatch] = useReducer(
        (prevState: State, action: Action) => {
            switch (action.type) {
                case 'onboard':
                    return {
                        ...prevState,
                        isLoading: false,
                        isOnboardingCompleted: action.isOnboardingCompleted,
                        user: action.user,
                    };
                case 'update_user':
                    return {
                        ...prevState,
                        user: action.user,
                    };
                default:
                    return prevState;
            }
        },
        {
            isLoading: true,
            isOnboardingCompleted: false,
            user: null,
        },
    );

    useEffect(() => {
        (async () => {
            let user: User | null = null;
            let isOnboardingCompleted = false;
            try {
                const userData = await AsyncStorage.getItem('user');

                if (userData) {
                    user = JSON.parse(userData);
                }
            } finally {
                if (user && Object.keys(user).length != 0) {
                    isOnboardingCompleted = true;
                }

                dispatch({
                    type: 'onboard',
                    isOnboardingCompleted: isOnboardingCompleted,
                    user: user,
                });
            }
        })();
    }, []);

    const authContext = useMemo(
        () => ({
            user: state.user,
            onboard: async (data: User) => {
                try {
                    const jsonValue = JSON.stringify(data);
                    await AsyncStorage.setItem('user', jsonValue);
                } catch (e) {
                    console.error(e);
                }

                dispatch({ type: 'onboard', isOnboardingCompleted: true, user: data });
            },
            update: async (data: User) => {
                try {
                    const jsonValue = JSON.stringify(data);
                    await AsyncStorage.setItem('user', jsonValue);
                } catch (e) {
                    console.error(e);
                }

                dispatch({ type: 'update_user', user: data });
                Alert.alert('Success', 'Saved!');
            },
            logout: async () => {
                try {
                    await AsyncStorage.clear();
                } catch (e) {
                    console.error(e);
                }

                dispatch({ type: 'onboard', isOnboardingCompleted: false, user: null });
            },
        }),
        [state.user],
    );

    if (state.isLoading) {
        return <SplashScreen />;
    }

    return (
        <AuthContext.Provider value={authContext}>
            <NavigationContainer>
                <Stack.Navigator
                    screenOptions={{
                        headerStyle: {
                            backgroundColor: '#dee3e9',
                        },
                        contentStyle: {
                            flex: 1,
                            backgroundColor: '#cad2d9',
                        },
                        headerTitleAlign: 'center',
                        headerBackButtonDisplayMode: 'minimal',
                        headerTitle: () => <LogoTitle />,
                        headerRight: () => <Header />,
                    }}
                >
                    {state.isOnboardingCompleted ? (
                        <>
                            <Stack.Screen name="home" component={Home} />
                            <Stack.Screen name="profile" component={Profile} />
                        </>
                    ) : (
                        <Stack.Screen
                            name="onboarding"
                            component={Onboarding}
                            options={{ title: 'Onboarding' }}
                        />
                    )}
                </Stack.Navigator>
            </NavigationContainer>
        </AuthContext.Provider>
    );
}

function App() {
    return (
        <SafeAreaProvider>
            <AppContent />
        </SafeAreaProvider>
    );
}

export default App;
