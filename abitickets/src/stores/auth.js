import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(null);
  const loading = ref(true);

  // Initialize from localStorage
  const initAuth = () => {
    const session = localStorage.getItem('ticketapp_session');
    if (session) {
      try {
        user.value = JSON.parse(session);
      } catch (error) {
        console.error('Invalid session:', error);
        localStorage.removeItem('ticketapp_session');
      }
    }
    loading.value = false;
  };

  // Login
  const login = (userData) => {
    user.value = userData;
    localStorage.setItem('ticketapp_session', JSON.stringify(userData));
  };

  // Logout
  const logout = () => {
    user.value = null;
    localStorage.removeItem('ticketapp_session');
  };

  // Computed
  const isAuthenticated = computed(() => user.value !== null);

  return {
    user,
    loading,
    isAuthenticated,
    initAuth,
    login,
    logout,
  };
});