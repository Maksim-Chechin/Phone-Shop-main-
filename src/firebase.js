// src/firebase.js
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyBiF_CgWJlH8Z4MshSiLN-LEyDYAapPx2s',
  authDomain: 'phone-shop-9b61a.firebaseapp.com',
  projectId: 'phone-shop-9b61a',
  storageBucket: 'phone-shop-9b61a.appspot.com',
  messagingSenderId: '150388691420',
  appId: '1:150388691420:web:2e4963c84033807ef17f19',
}

const firebaseApp = initializeApp(firebaseConfig)

export const auth = getAuth(firebaseApp)
export const db = getFirestore(firebaseApp)
