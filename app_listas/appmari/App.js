import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './screens/login/Login';
import Home from './screens/home/Home';
import funclog from './screens/funcaologin/funcao';
import funchome from './screens/funcaohome/funcao';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Login"
          component={Login}
          // options=[[
          //headerShown: false,
          // }}
        />
        
        <Stack.Screen
          name="Home"
          component={Home}
        />

        <Stack.Screen
          name="funcaohome"
          component={funchome}
        />

        <Stack.Screen
          name="funcaologin"
          component={funclog}
        />



      </Stack.Navigator>
    </NavigationContainer>
  );
}