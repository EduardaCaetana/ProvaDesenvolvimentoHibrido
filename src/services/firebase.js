import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAmf-tXiVIU2r8XWI7qhFqoqsgAA_IMwl8',
  authDomain: 'prova-mariaeduarda-devhibrido.firebaseapp.com',
  projectId: 'prova-mariaeduarda-devhibrido',
  storageBucket: 'prova-mariaeduarda-devhibrido.firebasestorage.app',
  messagingSenderId: '914408513229',
  appId: '1:914408513229:web:8ec022645ecee3e241d384',
  measurementId: 'G-P459VM3X2G',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);