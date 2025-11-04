import { defineStore } from 'pinia'
import { auth, db } from '@/firebase.js'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    role: null,
    userName: '',
  }),
  actions: {
    init() {
      onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          try {
            const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid))
            if (userDoc.exists()) {
              this.user = userDoc.data()
              this.role = this.user.role
            } else {
              this.user = {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                name: firebaseUser.displayName || ''
              }
              this.role = 'user'
            }
          } catch (error) {
            console.error('Ошибка загрузки данных пользователя:', error)
            this.user = {
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              name: firebaseUser.displayName || ''
            }
            this.role = 'user'
          }
        } else {
          this.user = null
          this.role = null
        }
      })
    },
    async logout() {
      try {
        await signOut(auth)
        this.user = null
        this.role = null
      } catch (error) {
        console.error('Ошибка при выходе:', error)
      }
    }
  }
})
