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
              <h2 class="text-2xl sm:text-3xl font-bold text-white mb-2">Create Account</h2>
              <p class="text-gray-400 text-sm sm:text-base">Join AbiTickets today</p>
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-4 sm:space-y-5">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <div class="relative">
                  <User class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" :size="20" />
                  <input
                    v-model="formData.name"
                    type="text"
                    :class="[
                      'w-full pl-12 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyber-blue/50 transition-all text-sm sm:text-base',
                      errors.name ? 'border-red-500/50' : 'border-white/10'
                    ]"
                    placeholder="John Doe"
                  />
                </div>
                <div v-if="errors.name" class="flex items-center gap-2 mt-2 text-red-400 text-xs sm:text-sm">
                  <AlertCircle :size="14" />
                  <span>{{ errors.name }}</span>
                </div>
              </div>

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
                <p class="text-xs text-gray-500 mt-2">Minimum 6 characters</p>
              </div>

              <button
                type="submit"
                :disabled="isLoading"
                class="w-full py-3 sm:py-4 bg-gradient-to-r from-cyber-blue to-cyber-purple text-white rounded-xl font-bold text-base sm:text-lg hover:scale-105 hover:shadow-2xl hover:shadow-cyber-blue/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {{ isLoading ? 'Creating Account...' : 'Create Account' }}
              </button>
            </form>

            <div class="mt-5 sm:mt-6 text-center">
              <p class="text-gray-400 text-sm">
                Already have an account?
                <router-link to="/login" class="text-cyber-blue hover:text-cyber-purple transition-colors font-semibold">
                  Login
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
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import AppLayout from '../components/AppLayout.vue';
import ToastNotification from '../components/ToastNotification.vue';
import { Ticket, User, Mail, Lock, AlertCircle } from 'lucide-vue-next';
import { registerUser } from '../utils/auth';
import { validateSignupForm } from '../utils/validation';

const router = useRouter();

const formData = ref({ name: '', email: '', password: '' });
const errors = ref({});
const toast = ref(null);
const isLoading = ref(false);

const handleSubmit = () => {
  isLoading.value = true;
  errors.value = {};

  const validation = validateSignupForm(formData.value.name, formData.value.email, formData.value.password);
  
  if (!validation.valid) {
    errors.value = validation.errors;
    isLoading.value = false;
    return;
  }

  const result = registerUser(formData.value.name, formData.value.email, formData.value.password);

  if (result.success) {
    toast.value = { message: 'Account created! Redirecting to login...', type: 'success' };
    setTimeout(() => router.push('/login'), 1500);
  } else {
    toast.value = { message: result.error, type: 'error' };
    isLoading.value = false;
  }
};
</script>