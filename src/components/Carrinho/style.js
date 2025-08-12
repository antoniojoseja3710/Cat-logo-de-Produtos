import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5', // Cinza Claro para fundo neutro
    padding: 16,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#616161', // Cinza Escuro para textos principais
    marginBottom: 10,
    marginTop: 20,
  },
  card: {
    backgroundColor: '#FF9800', // Laranja Vivo para destaque dos cards
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  receitaNome: {
    fontSize: 16,
    color: '#616161', // Cinza Escuro para texto do nome da receita
    marginBottom: 6,
  },
  botao: {
    backgroundColor: '#4CAF50', // Verde Folha para botões de ação principal
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  botaoTexto: {
    color: '#FFFFFF', // Branco para texto em botões
    fontWeight: 'bold',
  },
});