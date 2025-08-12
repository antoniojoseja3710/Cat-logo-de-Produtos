import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5', // Cinza Claro
    padding: 16,
    paddingTop: 60,
  },
  card: {
    backgroundColor: '#FF9800', // Laranja Vivo
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#616161', // Cinza Escuro
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#616161', // Cinza Escuro
    marginBottom: 8,
  },
  botao: {
    backgroundColor: '#4CAF50', // Verde Folha
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  botaoTexto: {
    color: '#FFFFFF', // Branco
    fontWeight: 'bold',
  },
});