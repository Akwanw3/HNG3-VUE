<template>
  <div v-if="!authStore.isAuthenticated" class="min-h-screen bg-cyber-darker flex items-center justify-center px-4">
    <div class="text-center max-w-md">
      <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-500/20 border border-red-500/50 mb-6">
        <AlertCircle class="text-red-400" :size="40" />
      </div>
      <h2 class="text-2xl font-bold text-white mb-2">Unauthorized Access</h2>
      <p class="text-gray-400 mb-6">Your session has expired. Please log in again.</p>
      <div class="flex items-center justify-center gap-2 text-cyber-blue">
        <div class="w-2 h-2 bg-cyber-blue rounded-full animate-pulse"></div>
        <span class="text-sm">Redirecting to login...</span>
      </div>
    </div>
  </div>

  <slot v-else></slot>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { AlertCircle } from 'lucide-vue-next';

const authStore = useAuthStore();
const router = useRouter();

onMounted(() => {
  if (!authStore.isAuthenticated) {
    setTimeout(() => {
      router.push('/login');
    }, 2000);
  }
});
</script>