<template>
  <AppLayout :show-header="false">
    <ToastNotification
      v-if="toast"
      :message="toast.message"
      :type="toast.type"
      @close="toast = null"
    />
    
    <div class="min-h-[85vh] flex items-center justify-center py-8 sm:py-12 px-4">
      <div class="w-full max-w-md">
        <div class="relative bg-white/5 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl">
          <div class="absolute -inset-1 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-3xl opacity-20 blur-xl"></div>
          
          <div class="relative z-10">
            <div class="text-center mb-6 sm:mb-8">
              <div class="inline-flex items-center justify-center w-14 sm:w-16 h-14 sm:h-16 rounded-2xl bg-cyber-blue/10 border border-cyber-blue/30 mb-4">
                <Ticket class="text-cyber-blue" :size="28" />
              </div>
              <h2 class="text-2xl sm:text-3xl font-bold text-white mb-2">Welcome Back</h2>
              <p class="text-gray-400 text-sm sm:text-base">Login to access your dashboard</p>
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-4 sm:space-y-5">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                <div class="relative">
                  <Mail class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" :size="20" />
                  <input
                    v-model="formData.email"
                    type="email"
                    :class="[
                      'w-full pl-12 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyber-blue/50 transition-all text-sm sm:text-base',
                      errors.email ? 'border-red-500/50' : 'border-white/10'
                    ]"
                    placeholder="you@example.com"
                  />
                </div>
                <div v-if="errors.email" class="flex items-center gap-2 mt-2 text-red-400 text-xs sm:text-sm">
                  <AlertCircle :size="14" />
                  <span>{{ errors.email }}</span>
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Password</label>
                <div class="relative">
                  <Lock class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" :size="20" />
                  <input
                    v-model="formData.password"
                    type="password"
                    :class="[
                      'w-full pl-12 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyber-blue/50 transition-all text-sm sm:text-base',
                      errors.password ? 'border-red-500/50' : 'border-white/10'
                    ]"
                    placeholder="••••••••"
                  />
                </div>
                <div v-if="errors.password" class="flex items-center gap-2 mt-2 text-red-400 text-xs sm:text-sm">
                  <AlertCircle :size="14" />
                  <span>{{ errors.password }}</span>
                </div>
              </div>

              <button
                type="submit"
                :disabled="isLoading"
                class="w-full py-3 sm:py-4 bg-gradient-to-r from-cyber-blue to-cyber-purple text-white rounded-xl font-bold text-base sm:text-lg hover:scale-105 hover:shadow-2xl hover:shadow-cyber-blue/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {{ isLoading ? 'Logging in...' : 'Login' }}
              </button>
            </form>

            <div class="mt-5 sm:mt-6 p-3 sm:p-4 bg-cyber-blue/10 border border-cyber-blue/30 rounded-xl">
              <div class="flex items-start gap-3">
                <Info class="text-cyber-blue flex-shrink-0 mt-0.5" :size="16" />
                <div class="flex-1">
                  <p class="text-xs sm:text-sm text-gray-300 font-medium mb-2">Demo Account</p>
                  <p class="text-xs text-gray-400 mb-3">
                    Email: <span class="text-cyber-blue">demo@abitickets.com</span><br />
                    Password: <span class="text-cyber-blue">demo123</span>
                  </p>
                  <button
                    type="button"
                    @click="fillDemo"
                    class="text-xs text-cyber-blue hover:text-cyber-purple transition-colors font-semibold"
                  >
                    Click to auto-fill →
                  </button>
                </div>
              </div>
            </div>

            <div class="mt-5 sm:mt-6 text-center">
              <p class="text-gray-400 text-sm">
                Don't have an account?
                <router-link to="/signup" class="text-cyber-blue hover:text-cyber-purple transition-colors font-semibold">
                  Sign up
                </router-link>
              </p>
            </div>
          </div>
        </div>

        <div class="text-center mt-4 sm:mt-6">
          <router-link to="/" class="text-gray-400 hover:text-cyber-blue transition-colors text-xs sm:text-sm">
            ← Back to Home
          </router-link>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import AppLayout from '../components/AppLayout.vue';
import ToastNotification from '../components/ToastNotification.vue';
import { Ticket, Mail, Lock, Info, AlertCircle } from 'lucide-vue-next';
import { loginUser, initializeDemoUser } from '../utils/auth';
import { validateLoginForm } from '../utils/validation';

const router = useRouter();
const authStore = useAuthStore();

const formData = ref({ email: '', password: '' });
const errors = ref({});
const toast = ref(null);
const isLoading = ref(false);

onMounted(() => {
  initializeDemoUser();
});

const fillDemo = () => {
  formData.value = { email: 'demo@abitickets.com', password: 'demo123' };
  errors.value = {};
};

const handleSubmit = () => {
  isLoading.value = true;
  errors.value = {};

  const validation = validateLoginForm(formData.value.email, formData.value.password);
  
  if (!validation.valid) {
    errors.value = validation.errors;
    isLoading.value = false;
    return;
  }

  const result = loginUser(formData.value.email, formData.value.password);

  if (result.success) {
    authStore.login(result.user);
    toast.value = { message: 'Login successful! Redirecting...', type: 'success' };
    setTimeout(() => router.push('/dashboard'), 1000);
  } else {
    toast.value = { message: result.error, type: 'error' };
    isLoading.value = false;
  }
};
</script>