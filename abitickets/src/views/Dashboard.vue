<template>
  <ProtectedRoute>
    <AppLayout>
      <div class="mb-8 sm:mb-12">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-2 h-2 bg-cyber-blue rounded-full animate-pulse"></div>
          <p class="text-gray-400 text-xs sm:text-sm uppercase tracking-wider">Dashboard</p>
        </div>
        <h1 class="text-4xl sm:text-5xl font-bold mb-3">
          <span class="text-white">Welcome back, </span>
          <span class="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">
            {{ authStore.user?.name }}
          </span>
        </h1>
        <p class="text-gray-400 text-base sm:text-lg">Here's an overview of your ticket management system</p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
        <div
          v-for="stat in statCards"
          :key="stat.label"
          class="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-white/10 hover:border-cyber-blue/50 transition-all hover:scale-105 cursor-pointer"
        >
          <div :class="`absolute -inset-0.5 ${stat.bgGlow} rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity`"></div>
          
          <div class="relative z-10">
            <div class="flex items-center justify-between mb-3 sm:mb-4">
              <div :class="`inline-flex items-center justify-center w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg`">
                <component :is="stat.icon" class="text-white" :size="20" />
              </div>
              <TrendingUp class="text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" :size="18" />
            </div>

            <div class="mb-2">
              <h3 class="text-3xl sm:text-4xl font-bold text-white mb-1">{{ stat.value }}</h3>
              <p class="text-gray-400 text-xs sm:text-sm font-medium">{{ stat.label }}</p>
            </div>

            <div class="flex items-center justify-between pt-2 sm:pt-3 border-t border-white/5">
              <span class="text-xs text-gray-500">{{ stat.description }}</span>
              <div :class="`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${stat.gradient}`"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="grid md:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
        <div class="relative overflow-hidden bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20 rounded-2xl p-6 sm:p-8 border border-cyber-blue/30">
          <div class="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-cyber-blue/30 rounded-full blur-3xl"></div>
          <div class="absolute bottom-0 left-0 w-24 sm:w-32 h-24 sm:h-32 bg-cyber-purple/30 rounded-full blur-3xl"></div>
          
          <div class="relative z-10">
            <div class="inline-flex items-center justify-center w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-cyber-blue/20 border border-cyber-blue/40 mb-4">
              <Ticket class="text-cyber-blue" :size="24" />
            </div>
            <h3 class="text-xl sm:text-2xl font-bold text-white mb-3">Create New Ticket</h3>
            <p class="text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">Start tracking a new support request or issue</p>
            <router-link
              to="/tickets"
              class="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-cyber-blue to-cyber-purple text-white rounded-xl font-semibold hover:scale-105 hover:shadow-xl hover:shadow-cyber-blue/50 transition-all text-sm sm:text-base"
            >
              Go to Tickets
              <ArrowRight :size="16" />
            </router-link>
          </div>
        </div>

        <div class="relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/10">
          <h3 class="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">Recent Activity</h3>
          
          <div v-if="tickets.length === 0" class="text-center py-6 sm:py-8">
            <div class="inline-flex items-center justify-center w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-gray-500/10 border border-gray-500/30 mb-4">
              <Ticket class="text-gray-500" :size="28" />
            </div>
            <p class="text-gray-400 mb-2 text-sm sm:text-base">No tickets yet</p>
            <p class="text-xs sm:text-sm text-gray-500">Create your first ticket to get started</p>
          </div>

          <div v-else class="space-y-3 sm:space-y-4">
            <div
              v-for="ticket in tickets.slice(0, 3)"
              :key="ticket.id"
              class="flex items-center gap-3 sm:gap-4 p-3 bg-white/5 rounded-xl border border-white/5 hover:border-cyber-blue/30 transition-colors"
            >
              <div :class="[
                'flex-shrink-0 w-2 h-2 rounded-full',
                ticket.status === 'open' ? 'bg-green-400' :
                ticket.status === 'in_progress' ? 'bg-amber-400' : 'bg-gray-400'
              ]"></div>
              <div class="flex-1 min-w-0">
                <p class="text-white font-medium truncate text-sm sm:text-base">{{ ticket.title }}</p>
                <p class="text-xs text-gray-500">{{ new Date(ticket.createdAt).toLocaleDateString() }}</p>
              </div>
              <span :class="[
                'px-2 sm:px-3 py-1 text-xs font-semibold rounded-full',
                ticket.status === 'open' ? 'bg-green-400/20 text-green-300' :
                ticket.status === 'in_progress' ? 'bg-amber-400/20 text-amber-300' :
                'bg-gray-400/20 text-gray-300'
              ]">
                {{ ticket.status.replace('_', ' ') }}
              </span>
            </div>
            
            <router-link
              v-if="tickets.length > 3"
              to="/tickets"
              class="block text-center text-cyber-blue hover:text-cyber-purple transition-colors text-xs sm:text-sm font-semibold mt-4"
            >
              View all {{ tickets.length }} tickets →
            </router-link>
          </div>
        </div>
      </div>

      <!-- Performance Insights -->
      <div class="relative overflow-hidden bg-gradient-to-r from-cyber-purple/20 via-cyber-pink/20 to-cyber-blue/20 rounded-2xl p-6 sm:p-8 border border-white/10">
        <div class="absolute top-0 right-0 w-32 sm:w-40 h-32 sm:h-40 bg-cyber-purple/30 rounded-full blur-3xl"></div>
        <div class="absolute bottom-0 left-0 w-32 sm:w-40 h-32 sm:h-40 bg-cyber-blue/30 rounded-full blur-3xl"></div>
        
        <div class="relative z-10 text-center max-w-3xl mx-auto">
          <h2 class="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">
            Keep Your Support Running Smoothly
          </h2>
          <p class="text-gray-300 mb-4 sm:mb-6 text-sm sm:text-base">
            Monitor your tickets, track resolution times, and ensure nothing falls through the cracks.
          </p>
          <div class="flex flex-wrap justify-center gap-4 sm:gap-6">
            <div class="text-center">
              <div class="text-xl sm:text-2xl font-bold text-cyber-blue mb-1">
                {{ stats.total > 0 ? Math.round((stats.closed / stats.total) * 100) : 0 }}%
              </div>
              <div class="text-xs text-gray-400">Resolution Rate</div>
            </div>
            <div class="w-px bg-white/10"></div>
            <div class="text-center">
              <div class="text-xl sm:text-2xl font-bold text-cyber-purple mb-1">{{ stats.inProgress }}</div>
              <div class="text-xs text-gray-400">Active Tasks</div>
            </div>
            <div class="w-px bg-white/10"></div>
            <div class="text-center">
              <div class="text-xl sm:text-2xl font-bold text-cyber-pink mb-1">{{ stats.open }}</div>
              <div class="text-xs text-gray-400">Pending</div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  </ProtectedRoute>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import AppLayout from '../components/AppLayout.vue';
import ProtectedRoute from '../components/ProtectedRoute.vue';
import { Ticket, BarChart3, Clock, CheckCircle, AlertCircle, TrendingUp, ArrowRight } from 'lucide-vue-next';

const authStore = useAuthStore();
const tickets = ref([]);

const stats = computed(() => ({
  total: tickets.value.length,
  open: tickets.value.filter(t => t.status === 'open').length,
  inProgress: tickets.value.filter(t => t.status === 'in_progress').length,
  closed: tickets.value.filter(t => t.status === 'closed').length
}));

const statCards = computed(() => [
  {
    label: 'Total Tickets',
    value: stats.value.total,
    icon: BarChart3,
    gradient: 'from-cyber-blue to-blue-400',
    bgGlow: 'bg-cyber-blue/20',
    description: 'All time'
  },
  {
    label: 'Open',
    value: stats.value.open,
    icon: AlertCircle,
    gradient: 'from-green-400 to-emerald-500',
    bgGlow: 'bg-green-400/20',
    description: 'Needs attention'
  },
  {
    label: 'In Progress',
    value: stats.value.inProgress,
    icon: Clock,
    gradient: 'from-amber-400 to-amber-500',
    bgGlow: 'bg-amber-400/20',
    description: 'Being worked on'
  },
  {
    label: 'Closed',
    value: stats.value.closed,
    icon: CheckCircle,
    gradient: 'from-gray-400 to-gray-500',
    bgGlow: 'bg-gray-400/20',
    description: 'Resolved'
  }
]);

const loadTickets = () => {
  const storedTickets = localStorage.getItem('abitickets_tickets');
  tickets.value = storedTickets ? JSON.parse(storedTickets) : [];
};

onMounted(() => {
  loadTickets();
});
</script>