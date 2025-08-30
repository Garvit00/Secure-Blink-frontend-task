<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const email = ref('')
const password = ref('')
const error = ref('')
const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

async function onSubmit(e) {
  e.preventDefault()
  error.value = ''
  try {
    await auth.login(email.value, password.value)
    const to = route.query.redirect || { name: 'dashboard' }
    router.push(to)
  } catch (err) {
    error.value = err?.message || 'Login failed'
  }
}
</script>

<template>
  <section class="grid grid-cols-2 h-screen-[120vh] overflow-hidden">
    <div class=" relative w-[751px] h-[616px] left-[-200px]">
      <img src="@/assets/left-about.png" alt="">
    </div>
    <div class="relative top-[180px] left-[100px]">
      <h2 class="text-3xl text-black font-black">Login to Access Dashboard</h2>
      <form @submit.prevent="onSubmit" class="max-w-sm mx-auto font-sans">
        <div class="flex flex-col gap-6">
          <div class="flex flex-col gap-2 py-5">
            <label for="email" class="text-sm font-semibold text-gray-800">
              Email
              <span class="text-red-500" aria-hidden="true">*</span>
              <span class="sr-only">required</span>
            </label>
            <input id="email" v-model="email" type="email" required
              class="h-10 w-full rounded-sm border border-gray-300 px-3 text-gray-900 outline-none focus:border-transparent focus:ring-2 focus:ring-blue-400" />
          </div>

          <!-- Password + Forget link -->
          <div class="flex flex-col gap-2">
            <div class="flex items-center justify-between">
              <label for="password" class="text-sm font-semibold text-gray-800">
                Password
                <span class="text-red-500" aria-hidden="true">*</span>
                <span class="sr-only">required</span>
              </label>
              <a href="#" class="text-sm font-medium text-red-500 hover:underline">
                Forget Password?
              </a>
            </div>
            <input id="password" v-model="password" type="password" required
              class="h-10 w-full rounded-sm border border-gray-300 px-3 text-gray-900 outline-none focus:border-transparent focus:ring-2 focus:ring-blue-400" />
          </div>

          <!-- Button -->
          <button type="submit"
            class="self-center w-64 rounded-full border-2 border-blue-400 bg-white px-8 py-3 text-lg font-medium text-blue-500 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400/60">
            <span class="inline-flex items-center gap-2 cursor-pointer">
              Login <span aria-hidden="true">»</span>
            </span>
          </button>
        </div>
      </form>
    </div>

  </section>
</template>
