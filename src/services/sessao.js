import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

let tokenEmMemoria = null;

// Armazena o token com SecureStore no dispositivo movel e apenas em memoria na web (evitando LocalStorage)
export async function entrar(email) {
  const token = `tok_${email}_${Date.now()}`;
  tokenEmMemoria = token;

  if (Platform.OS !== 'web') {
    await SecureStore.setItemAsync('token', token);
  }

  return token;
}

export async function obterToken() {
  if (Platform.OS !== 'web') {
    return SecureStore.getItemAsync('token');
  }
  return tokenEmMemoria;
}