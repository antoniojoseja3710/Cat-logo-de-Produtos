import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import produtos from '../../../assets/produtos.json';
import styles from './style';

export default function Produtos({ route, navigation }) {
  const { tipo } = route.params;
  const listaProdutos = produtos[tipo] || [];

  return (
    <ScrollView style={styles.container}>
      {listaProdutos.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.nome}>{item.nome}</Text>
          <TouchableOpacity
            style={styles.botao}
            onPress={() =>
              navigation.navigate('Detalhes', {
                nome: item.nome,
                detalhes: item.detalhes,
              })
            }
          >
            <Text style={styles.botaoTexto}>Detalhes</Text>
          </TouchableOpacity>
          
        </View>
      ))}
    </ScrollView>
  );
}