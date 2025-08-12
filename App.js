import React from 'react';
import {StyleSheet} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';


import Home from './src/components/Home';
import Produtos from './src/components/Produtos';
import Detalhes from './src/components/Detalhes';
import Carrinho from './src/components/Carrinho';

const Stack= createStackNavigator();

function Tabs(){
  return(
    <Tab.Navigator>
      <Tab.Screen name = "Home" component={Home}/>
      <Tab.Screen name = "Carrinho" component={Carrinho}/>
    </Tab.Navigator>
  );
}



export default function App(){
  return(
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#991100',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen name="CATÁLOGO DE PRODUTOS" component={Home}/>
        <Stack.Screen name="Produtos" component={Produtos}/>
        <Stack.Screen name="Detalhes" component={Detalhes}/> 
        <Stack.Screen name="Carrinho" component={Carrinho}/>      
      </Stack.Navigator>
    </NavigationContainer>

  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "space-around",
        alignItems: "center",
        backgroundColor: "#f00",
    },
    titulo:{
      flex: 1,
      alignItems:"center",
    }

});
