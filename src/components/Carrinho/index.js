import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import produtos from '../../../assets/produtos.json';
import styles from './style';

export default function Carrinho({ route, navigation }) {
  const { alimento, limpeza, acessorio } = route.params;

  const listaProdutos1 = produtos["alimento"] || [];
  const listaProdutos2 = produtos["limpeza"] || [];
  const listaProdutos3 = produtos["acessorio"] || [];

  const renderProdutos = (lista) =>
    lista
      .filter((item) => item.carrinho === 'sim')
      .map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.produtoNome}>{item.nome}</Text>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Detalhes', {
                nome: item.nome,
                detalhes: item.detalhes,
              })
            }
            style={styles.botao}
          >
            <Text style={styles.botaoTexto}>Ver Detalhes</Text>
          </TouchableOpacity>
        </View>
        
      ));

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>ALIMENTOS</Text>
      {renderProdutos(listaProdutos1)}
      <Text style={styles.titulo}>LIMPEZA</Text>
      {renderProdutos(listaProdutos2)}
      <Text style={styles.titulo}>ACESSÓRIOS</Text>
      {renderProdutos(listaProdutos3)}
    </ScrollView>
  );
}