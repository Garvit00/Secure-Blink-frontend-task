<!-- <script setup>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

function goHome() {
  router.push({ name: 'home' })
}
function goDash() {
  router.push({ name: 'dashboard' })
}
function goLogin() {
  router.push({ name: 'login' })
}
function doLogout() {
  auth.logout()
  router.push({ name: 'home' })
}
</script>

<template>
  <header class="nav">
    <div class="nav__left" @click="goHome" role="button" tabindex="0">My Vue Site</div>
    <nav class="nav__links">
      <a @click.prevent="goHome" href="#">Home</a>
      <a @click.prevent="goDash" href="#">Dashboard</a>
      <template v-if="auth.isAuthed">
        <span class="user">{{ auth.user?.email }}</span>
        <button class="btn" @click="doLogout">Logout</button>
      </template>
      <template v-else>
        <button class="btn" @click="goLogin">Login</button>
      </template>
    </nav>
  </header>
</template>

<style scoped>
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
}
.nav__left {
  font-weight: 700;
  cursor: pointer;
}
.nav__links {
  display: flex;
  gap: 12px;
  align-items: center;
}
.nav a {
  color: #333;
  text-decoration: none;
}
.btn {
  padding: 6px 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  background: #fafafa;
  cursor: pointer;
}
.user {
  color: #666;
  margin-right: 8px;
}
</style> -->
