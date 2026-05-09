import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Text, Image } from "react-native";

import { HomeScreen } from "./components/screens/HomeScreen";
import { PostsScreen } from "./components/screens/PostsScreen";
import { PostDetailsScreen } from "./components/screens/PostDetailsScreen";
import FirstReactLabScreen from "./components/screens/FirstReactLabScreen";
import Lab12Screen from "./components/screens/Lab12Screen";
import FlexCardScreen from "./components/screens/FlexCardScreen";

export default function App() {
  const Stack = createNativeStackNavigator();

  //   function LogoTitle() {
  //     return (
  //       <View>
  //         <Text>Home</Text>
  //         <Image
  //           style={{ width: 50, height: 50 }}
  //           source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
  //         />
  //       </View>
  //     );
  //   }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: "#a9e6b9",
          },
          headerTintColor: "#ffffff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      >
        <Stack.Screen
          name="Posts"
          component={PostsScreen}
          options={{
            title: "Lista wiadomości",
          }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Home" }}
        />
        <Stack.Screen
          name="FirstLab"
          component={FirstReactLabScreen}
          options={{ title: "Laboratorium 9 i 10" }}
        />
        <Stack.Screen
          name="LabTwelve"
          component={Lab12Screen}
          options={{ title: "Laboratorium 12" }}
        />
        <Stack.Screen
          name="FlexCards"
          component={FlexCardScreen}
          options={{ title: "Laboratorium 12 - Flex Cards" }}
        />
        <Stack.Screen
          name="Details"
          component={PostDetailsScreen}
          options={({ route }) => ({
            title: "Szczegóły wiadomości o id: " + route.params.postId,
            headerStyle: {
              backgroundColor: "pink",
            },
            headerTint: "#AACCBB",
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
