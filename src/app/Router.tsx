import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";

import LoginScreen from "../screens/login/LoginScreen";

const Router = () => {
  const Stack = createNativeStackNavigator();

  const AppTheme = {
    ...DefaultTheme,
    flex: 1,
    colors: {
      ...DefaultTheme.colors,
      background: "#121315"
    },
  };

  return (
    <NavigationContainer theme={AppTheme}>
      <Stack.Navigator 
        initialRouteName="Login" 
        screenOptions={{
          headerShown: false
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Router;