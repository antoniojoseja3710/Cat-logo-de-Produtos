import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5', // Cinza Claro
    padding: 16,
  },
  viewTextImg: {
    backgroundColor: '#FF9800', // Laranja Vivo
    borderWidth: 2,
    borderColor: '#616161', // Cinza Escuro
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    color: '#616161', // Cinza
    fontWeight: 'bold',
    marginBottom: 1,
  },
  imagem: {
    width: '30%',
    height: 120,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  footerText: {
    color: '#666666',
    fontSize: 14,
    textAlign: 'center',
    fontFamily: 'Arial',
  },
   button: {
    backgroundColor: '#FF5500',
    padding: 12,
    marginLeft: 255,
    marginBottom: 20,
    borderRadius: 8,
    alignItems: 'center',  
    justifyContent: 'center',
  }
});