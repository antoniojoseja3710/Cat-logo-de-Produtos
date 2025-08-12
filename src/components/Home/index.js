import React, { useEffect, useState } from 'react';
import { Text, Image, TouchableOpacity, ActivityIndicator, View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import styles from './style';

export default function Home({ navigation }) {
  const [mensagem, setMensagem] = useState('Carregando...');
  const [conteudo, setConteudo] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMensagem('Seja Bem-vindo! Explore nossas ofertas de alimentos, produtos de limpeza e acessórios para o seu dia a dia. Seu carrinho está pronto para ser abastecido!"');
      setConteudo(
        <>
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              navigation.navigate('Carrinho', {
                alimento: 'alimento',
                limpeza: 'limpeza',
                acessorio: 'acessorio',
              })
            }
          >
            <Text>CARRINHO</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.viewTextImg}
            onPress={() => navigation.navigate('Produtos', { tipo: 'alimento' })}
          >
            <Text style={styles.text}>Alimentos</Text>
            <Image
              style={styles.imagem}
              source={require('../../../assets/alimento.jpeg')}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.viewTextImg}
            onPress={() => navigation.navigate('Produtos', { tipo: 'limpeza' })}
          >
            <Text style={styles.text}>Limpeza</Text>
            <Image
              style={styles.imagem}
              source={require('../../../assets/limpeza.jpeg')}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.viewTextImg}
            onPress={() => navigation.navigate('Produtos', { tipo: 'acessorio' })}
          >
            <Text style={styles.text}>Acessórios</Text>
            <Image
              style={styles.imagem}
              source={require('../../../assets/acessorio.jpg')}
            />
          </TouchableOpacity>
          <View style={styles.footer}>
            <Text style={styles.footerText}>© 2025 Catálogo de Produtos - Todos os direitos reservados</Text>
        </View>
        </>
        
      );
    }, 3000); // Aqui a página leva 3 segundos para carregar com a utilização do "useEffect"

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        
        <View style={{ marginBottom: 20 }}>
          {mensagem === 'Carregando...' ? (
            <ActivityIndicator size="large" color="#0000ff" />
          ) : (
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{mensagem}</Text>
          )}
        </View>
        

        {conteudo}
        
        
      </SafeAreaView>
    </SafeAreaProvider>
  );
}