<template>
  <div class="min-h-screen bg-cyber-darker">
    <!-- Header -->
    <header
      v-if="showHeader"
      class="sticky top-0 z-40 backdrop-blur-lg bg-cyber-dark/80 border-b border-cyber-blue/20"
    >
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <router-link to="/" class="flex items-center gap-3 group">
            <div class="relative">
              <Ticket
                class="text-cyber-blue transition-transform group-hover:scale-110"
                :size="28"
              />
              <div class="absolute inset-0 bg-cyber-blue/20 blur-xl rounded-full"></div>
            </div>
            <span
              class="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent"
            >
              AbiTickets
            </span>
          </router-link>

          <!-- Desktop Navigation -->
          <nav v-if="authStore.isAuthenticated" class="hidden md:flex items-center gap-4 lg:gap-6">
            <router-link
              to="/dashboard"
              class="flex items-center gap-2 text-gray-300 hover:text-cyber-blue transition-colors text-sm lg:text-base"
            >
              <LayoutDashboard :size="18" />
              Dashboard
            </router-link>
            <router-link
              to="/tickets"
              class="flex items-center gap-2 text-gray-300 hover:text-cyber-blue transition-colors text-sm lg:text-base"
            >
              <Ticket :size="18" />
              Tickets
            </router-link>
            <button
              @click="handleLogout"
              class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-red-500/50 transition-all text-sm"
            >
              <LogOut :size="16" />
              Logout
            </button>
          </nav>

          <!-- Mobile Menu Button -->
          <button
            v-if="authStore.isAuthenticated"
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="md:hidden text-cyber-blue p-2"
          >
            <X v-if="mobileMenuOpen" :size="28" />
            <Menu v-else :size="28" />
          </button>
        </div>

        <!-- Mobile Menu -->
        <div v-if="mobileMenuOpen && authStore.isAuthenticated" class="md:hidden py-4 space-y-2 border-t border-cyber-blue/20">
          <router-link
            to="/dashboard"
            @click="mobileMenuOpen = false"
            class="flex items-center gap-2 px-4 py-3 text-gray-300 hover:bg-cyber-blue/10 rounded-lg transition"
          >
            <LayoutDashboard :size="18" />
            Dashboard
          </router-link>
          <router-link
            to="/tickets"
            @click="mobileMenuOpen = false"
            class="flex items-center gap-2 px-4 py-3 text-gray-300 hover:bg-cyber-blue/10 rounded-lg transition"
          >
            <Ticket :size="18" />
            Tickets
          </router-link>
          <button
            @click="handleLogout"
            class="flex items-center gap-2 w-full px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition"
          >
            <LogOut :size="18" />
            Logout
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <slot></slot>
    </main>

    <!-- Footer -->
    <footer class="mt-16 sm:mt-20 border-t border-cyber-blue/20 bg-cyber-dark/50 backdrop-blur-lg">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div class="text-center">
          <p class="text-gray-400 text-sm">
            &copy; 2025 <span class="text-cyber-blue font-semibold">AbiTickets</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { Ticket, Menu, X, LogOut, LayoutDashboard } from 'lucide-vue-next';

defineProps({
  showHeader: {
    type: Boolean,
    default: true
  }
});

const authStore = useAuthStore();
const router = useRouter();
const mobileMenuOpen = ref(false);

const handleLogout = () => {
  authStore.logout();
  mobileMenuOpen.value = false;
  router.push('/');
};
</script>