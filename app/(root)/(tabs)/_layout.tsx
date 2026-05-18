// import { Icon, Label, NativeTabs } from 'expo-router/unstable-native-tabs';

// export default function TabLayout() {
//     return (
//         <NativeTabs>
//             <NativeTabs.Trigger name="index">
//                 <Icon sf="house.fill" md="house" color="#000" />
//                 <Label style={{ color: "#000" }}>Home</Label>
//             </NativeTabs.Trigger>
//             <NativeTabs.Trigger name="services">
//                 <Icon sf="wrench.and.screwdriver.fill" md="build" color="#000" />
//                 <Label style={{ color: "#000" }}>Services</Label>
//             </NativeTabs.Trigger>

//             {/* create property */}
//             <NativeTabs.Trigger name="notification">
//                 <Icon sf="bell.fill" md="notifications" />
//                 <Label>Notification</Label>
//             </NativeTabs.Trigger>

//             {/* create profile */}
//             <NativeTabs.Trigger name="profile">
//                 <Icon sf="person.fill" md="person" />
//                 <Label>Profile</Label>
//             </NativeTabs.Trigger>
//         </NativeTabs>
//     );
// }


import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
    return (
        <Tabs>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home" size={24} color={color ?? "#000"} />
                    ),
                }}
            />

            <Tabs.Screen
                name="services"
                options={{
                    title: "Services",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="construct" size={size} color={color} />
                    ),
                }}
            />

            <Tabs.Screen
                name="notification"
                options={{
                    title: "Notification",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="notifications" size={size} color={color} />
                    ),
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="person" size={size} color={color} />
                    ),
                }}
            />
        </Tabs>
    );
}
