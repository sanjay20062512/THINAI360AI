import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { HapticTab } from '../../components/HapticTab';
import { IconSymbol } from '../../components/ui/IconSymbol';
import TabBarBackground from '../../components/ui/TabBarBackground';

function TabLayout() {
    const colorScheme = useColorScheme();
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
                headerShown: false,
                tabBarButton: HapticTab,
                tabBarBackground: TabBarBackground,
                tabBarStyle: Platform.select({
                    ios: {
                        position: 'absolute',
                    },
                    default: {},
                }),
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
                }}
            />
            <Tabs.Screen
                name="farmerforum"
                options={{
                    title: 'Forum',
                    tabBarIcon: ({ color }) => <IconSymbol size={28} name="person.2.fill" color={color} />,
                }}
            />
            <Tabs.Screen
                name="chatbot"
                options={{
                    title: 'AI Helper',
                    tabBarIcon: ({ color, focused }) => (
                        <IconSymbol size={28} name="message.fill" color={color} />
                    ),
                    tabBarLabelStyle: {
                        fontWeight: '700',
                    },
                    tabBarItemStyle: {
                        backgroundColor: colorScheme === 'dark' ? '#1e3a8a' : '#dbeafe',
                        borderRadius: 16,
                        marginHorizontal: 24,
                        marginVertical: 4,
                        paddingTop: 4,
                    },
                    tabBarActiveTintColor: colorScheme === 'dark' ? '#eff6ff' : '#1e3a8a',
                    tabBarInactiveTintColor: colorScheme === 'dark' ? '#93c5fd' : '#60a5fa',
                }}
            />
            <Tabs.Screen
                name="explore"
                options={{
                    title: 'Schemes',
                    tabBarIcon: ({ color }) => <IconSymbol size={28} name="scroll.fill" color={color} />,
                }}
            />
            <Tabs.Screen
                name="organic"
                options={{
                    title: 'Organic',
                    tabBarIcon: ({ color }) => <IconSymbol size={28} name="leaf.fill" color={color} />,
                }}
            />
        </Tabs>
    );
}

export default TabLayout;
