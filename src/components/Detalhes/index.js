import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import styles from './style';

export default function Detalhes({ route}) {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>{route.params?.nome}</Text>
        <Text style={styles.description}>{route.params?.detalhes}</Text>

        <Pressable
          onPress={() => console.log("Adicionado ao carrinho")}
          style={({ pressed }) => [
            styles.button,
            { opacity: pressed ? 0.6 : 1 }
          ]}
        >
          <Text style={styles.buttonText}>Adicionar ao carrinho</Text>
        </Pressable>
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2025 Catálogo de Produtos - Todos os direitos reservados</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}