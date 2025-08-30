import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token') || null,
  }),
  getters: {
    isAuthed: (s) => !!s.token,
  },
  actions: {
    async login(email, password) {
      // fake auth for frontend only: accept any non-empty values
      if (!email || !password) throw new Erorr('email and password are required!')
      // for backend use JWT and get a JWT token
      const fakeToken = btoa(`${email}:${Date.now()}`)
      const user = { email }
      this.user = user
      this.token = fakeToken
      localStorage.setItem('user', JSON.stringify(user))
      localStorage.setItem('token', fakeToken)
    },
    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('user')
      localStorage.removeItem('token')
    },
  },
})
