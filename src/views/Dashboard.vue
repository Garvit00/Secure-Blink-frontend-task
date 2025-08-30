<script setup>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

function logout() {
  auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="flex h-screen-[120vh] bg-gray-50">
    <!-- Sidebar -->
    <aside class="w-30 bg-white shadow-xl flex flex-col gap-6 items-center py-6 space-y-10 h-[765px]">
      <div class="flex flex-col items-center bg-white shadow-xl w-[70px] h-[70px]">
        <button class="text-blue-600 cursor-pointer">
          <img src="@/assets/dashboard/dashboard.svg" class="size-9" alt="dashboard">
        </button>
        <span class="text-xs text-gray-400 py-2">Dashboard</span>
      </div>
      <div class="flex flex-col items-center bg-white hover:shadow-xl w-[70px] h-[70px]">
        <button class="text-blue-600 cursor-pointer">
          <img src="@/assets/dashboard/analytics.svg" class="size-9" alt="analytics">
        </button>
        <span class="text-xs text-gray-400 py-2">Analytics</span>
      </div>
      <div class="flex flex-col items-center bg-white hover:shadow-xl w-[70px] h-[70px]">
        <button class="text-gray-400 hover:text-blue-600 cursor-pointer">
          <img src="@/assets/dashboard/Trading.svg" class="size-9" alt="trading">
        </button>
        <span class="text-xs text-gray-400 py-2">Trading</span>
      </div>
      <div class="flex flex-col items-center bg-white hover:shadow-xl w-[70px] h-[70px]">
        <button class="text-blue-600 cursor-pointer">
          <img src="@/assets/dashboard/Notifications.svg" class="size-9" alt="dashboard">
        </button>
        <span class="text-xs text-gray-400 py-2">Notifications</span>
      </div>
      <div class="flex-grow"></div>
      <div class="flex flex-col items-center bg-white hover:shadow-xl w-[70px] h-[70px]">
        <button @click="logout" class="text-blue-600 hover:text-red-600 cursor-pointer">
          <img src="@/assets/dashboard/logout.svg" class="size-9" alt="dashboard">
          <span class="text-xs text-gray-400 py-2">Logout</span>
        </button>
      </div>
    </aside>

    <!-- Main content -->
    <main class="flex-1 p-9">
      <!-- Header -->
      <header class="flex justify-between items-center mb-10">
        <div>
          <h1 class="text-2xl font-bold text-gray-800 py-3">Dashboard</h1>
          <p class="text-gray-500">Welcome back, Andrew</p>
        </div>
        <div class="flex items-center gap-4">
          <button class="px-6 py-2 bg-blue-600 text-white rounded-sm shadow hover:bg-blue-700">
            <span class="flex gap-3 justify-between items-center"><img src="@/assets/dashboard/add.svg" alt="add"
                class="size-4" />Add Unit</span></button>
          <div class="flex items-center gap-2">
            <img src="https://i.pravatar.cc/40" alt="avatar" class="w-10 h-10 rounded-full" />
            <span class="text-gray-700 font-medium">Andrew Johnstons</span>
          </div>
        </div>
      </header>

      <!-- Stats Section -->
      <section class="grid grid-cols-7 gap-6 mb-10 text-black overflow-x-hidden">
        <div class="py-6">
          <p class="text-sm text-gray-500">BALANCE</p>
          <p class="text-xl font-semibold py-3">$5900.00</p>
        </div>
        <div class="relative top-[30px] left-[30px] h-12 w-0.5 bg-gray-300"></div>
        <div class="py-6">
          <p class="text-sm text-gray-500">PROFITS</p>
          <p class="text-xl font-semibold py-3">$950.00 <span class="text-blue-500 text-sm">▲ +56%</span></p>
        </div>
        <div class="relative top-[30px] left-[40px] h-12 w-0.5 bg-gray-300"></div>
        <div class="py-6">
          <p class="text-sm text-gray-500">LOSSES</p>
          <p class="text-xl font-semibold py-3">$450.00 <span class="text-red-500 text-sm">▼ -56%</span></p>
        </div>
        <div class="relative top-[30px] left-[40px] h-12 w-0.5 bg-gray-300"></div>
        <div class="py-6">
          <p class="text-sm text-gray-500">CURRENCIES</p>
          <div class="flex gap-2 mt-1 py-3">
            <div class="relative right-8 w-[33px] h-[33px] rounded-full bg-blue-100"><img
                class="relative left-[8px] top-[7px]" src="@/assets/dashboard/bitcoin-2.svg" alt="bitcoin"></div>
            <div class="relative right-8 w-[33px] h-[33px] rounded-full bg-blue-100"><img
                class="relative left-[8px] top-[7px]" src="@/assets/dashboard/dollar.svg" alt="dollar"></div>
            <div class="relative right-8 w-[33px] h-[33px] rounded-full bg-blue-100"><img
                class="relative left-[2px] top-[7px]" src="@/assets/dashboard/euro.svg" alt="euro"></div>
            <div class="relative right-8 w-[33px] h-[33px] rounded-full bg-blue-100"><img
                class="relative left-[6px] top-[7px]" src="@/assets/dashboard/yen.svg" alt="yen"></div>
          </div>
        </div>
      </section>

      <!-- Country stats -->
      <section class="grid grid-cols-6 gap-4 bg-white text-black shadow-lg rounded-lg p-4 mb-10 py-8 overflow-x-hidden">
        <div class="text-center">
          <p class="font-semibold">Italy</p>
          <p class="text-lg text-black">475 <span class="text-green-500">▲</span></p>
          <div class="flex flex-col items-center">
            <svg class="w-20 h-10" viewBox="0 0 100 40" fill="none">
              <path d="M5 25 L20 15 L35 20 L50 10 L65 18 L80 15 L95 20" stroke="#3B82F6" stroke-width="2" fill="none" />
            </svg>
          </div>
        </div>
        <div class="text-center">
          <p class="font-semibold">United States</p>
          <p class="text-lg text-black">431 <span class="text-green-500">▲</span></p>
          <div class="flex flex-col items-center">
            <svg class="w-20 h-10" viewBox="0 0 100 40" fill="none">
              <path d="M5 30 L25 22 L45 28 L65 24 L85 18" stroke="#3B82F6" stroke-width="2" fill="none" />
            </svg>
          </div>
        </div>
        <div class="text-center">
          <p class="font-semibold">Canada</p>
          <p class="text-lg text-black">174 <span class="text-red-500">▼</span></p>
          <div class="flex flex-col items-center">
            <svg class="w-20 h-10" viewBox="0 0 100 40" fill="none">
              <path d="M5 15 L25 22 L45 18 L65 26 L85 22" stroke="#EF4444" stroke-width="2" fill="none" />
            </svg>
          </div>
        </div>
        <div class="text-center">
          <p class="font-semibold">Spain</p>
          <p class="text-lg text-black">475 <span class="text-green-500">▲</span></p>
          <div class="flex flex-col items-center">
            <svg class="w-20 h-10" viewBox="0 0 100 40" fill="none">
              <path d="M5 25 L20 15 L35 20 L50 10 L65 18 L80 15 L95 20" stroke="#3B82F6" stroke-width="2" fill="none" />
            </svg>
          </div>
        </div>
        <div class="text-center">
          <p class="font-semibold">Japan</p>
          <p class="text-lg text-black">134 <span class="text-green-500">▲</span></p>
          <div class="flex flex-col items-center">
            <svg class="w-20 h-10" viewBox="0 0 100 40" fill="none">
              <path d="M5 25 L25 20 L45 25 L65 22 L85 15" stroke="#10B981" stroke-width="2" fill="none" />
            </svg>
          </div>
        </div>
        <div class="text-center">
          <p class="font-semibold">South Africa</p>
          <p class="text-lg text-black">471 <span class="text-red-500">▼</span></p>
          <div class="flex flex-col items-center">
            <svg class="w-20 h-10" viewBox="0 0 100 40" fill="none">
              <path d="M5 15 L25 22 L45 18 L65 26 L85 22" stroke="#EF4444" stroke-width="2" fill="none" />
            </svg>
          </div>
        </div>
      </section>

      <!-- Team Members & Comparison -->
      <section class="grid grid-cols-2 gap-4 py-6 text-black overflow-x-hidden">
        <!-- Team Members -->
          <h2 class="text-2xl h-[10px] font-semibold">Team Members</h2>
          <a href="#" class="text-blue-600 text-sm relative right-[100px] top-[5px]">View All</a>
          <h2 class="text-2xl relative bottom-[38px] -right-[24em] font-semibold h-[10px]">Comparison</h2>
            <a href="#" class="relative bottom-[30px] -right-[32em] text-blue-600 text-sm">View All</a>
          <ul class="">
            <div class="relative bottom-3 bg-white shadow-lg rounded-lg p-2">
            <li class="flex justify-between items-center">
              <div class="flex items-center gap-3">
                <img src="https://i.pravatar.cc/30" class="w-8 h-8 rounded-full" />
                <span>Andrew Johnston</span>
              </div>
              <span class="px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded">Top Trader</span>
            </li>
            </div>
            <div class="bg-white shadow-lg rounded-lg p-2">
            <li class="flex justify-between items-center">
              <div class="flex items-center gap-3">
                <img src="https://i.pravatar.cc/31" class="w-8 h-8 rounded-full" />
                <span>Anna Atkinsons</span>
              </div>
              <span class="px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded">Manager</span>
            </li>
            </div>
            <div class="relative -bottom-5 bg-white shadow-lg rounded-lg p-2">
            <li class="flex justify-between items-center">
              <div class="flex items-center gap-3">
                <img src="https://i.pravatar.cc/32" class="w-8 h-8 rounded-full" />
                <span>Mark Atkinsons</span>
              </div>
              <span class="px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded">Top Trader</span>
            </li>
            </div>
            <div class="relative -bottom-8 bg-white shadow-lg rounded-lg p-2">
            <li class="flex justify-between items-center">
              <div class="flex items-center gap-3">
                <img src="https://i.pravatar.cc/33" class="w-8 h-8 rounded-full" />
                <span>Johanna Tairons</span>
              </div>
              <span class="px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded">Manager</span>
            </li>
            </div>
          </ul>

        <!-- Comparison -->
        <div class="bg-white shadow rounded-lg p-6">
          
          <div class="space-y-4">
            <div>
              <div class="flex justify-between mb-1">
                <span class="flex gap-3 py-3"><img src="@/assets/dashboard/usa.svg" alt="">United States</span>
                <span class="relative -bottom-[15px]">93%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-blue-600 h-2 rounded-full" style="width:93%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span class="flex gap-3 py-3"><img src="@/assets/dashboard/italy.svg" alt="italy">Italy</span>
                <span class="relative -bottom-[18px]">73%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-blue-600 h-2 rounded-full" style="width:73%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span class="flex gap-3 py-3"><img src="@/assets/dashboard/spain.svg" alt="spain">Spain</span>
                <span class="relative -bottom-[15px]">13%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-blue-600 h-2 rounded-full" style="width:13%"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<style>
</style>
